import { replaceWithVariables } from './textReplacer';

export interface SearchableItem {
	title: string;
	href: string;
	type: string;
	slug?: string;
	ancla?: string;
	content?: string;
	preview?: string;
}

interface Seccion {
	item: SearchableItem;
	/** Título de la sección, o de la página si es la introducción. */
	titulo: string;
	/** Página y categoría a las que pertenece. */
	lugar: string;
	contenido: string;
}

// El índice se baja y se normaliza una sola vez, no en cada tecla.
let indice: Promise<Seccion[]> | null = null;

export function resetSearchIndexCache(): void {
	indice = null;
}

/** Carga el índice que se genera al compilar (src/routes/search-index.json). */
export function loadSearchIndex(): Promise<Seccion[]> {
	indice ??= bajarIndice().catch((error) => {
		console.error('Error cargando índice de búsqueda:', error);
		indice = null;
		return [];
	});
	return indice;
}

async function bajarIndice(): Promise<Seccion[]> {
	const response = await fetch('/search-index.json');
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const items: SearchableItem[] = await response.json();
	return items.map((item) => {
		const titulo = normalizar(item.title);
		return {
			item,
			titulo: item.ancla ? titulo.slice(titulo.lastIndexOf('›') + 1) : titulo,
			lugar: `${titulo} ${normalizar(item.type)}`,
			contenido: normalizar(item.content ?? ''),
		};
	});
}

/** Minúsculas y sin acentos. Conserva el largo del texto, para poder ubicar la coincidencia. */
function normalizar(texto: string): string {
	return texto.replace(/[^\x00-\x7F]/g, (c) => c.normalize('NFD')[0]).toLowerCase();
}

const PALABRAS_VACIAS = new Set(
	'a al como con cual de del el en es esta hacer hago la las lo los me mi no o para por puedo que se si su un una y'.split(
		' ',
	),
);

// Lo que la gente escribe y cómo figura en el manual.
const EQUIVALENTES: [RegExp, string[]][] = [
	[/^c(i?e)rr/, ['cerr', 'cierr']],
	[/^(afip|arca)$/, ['arca', 'afip']],
	[/^(boleta|factur)/, ['factur']],
	[/^(borr|elimin|anul)/, ['anul', 'elimin', 'borr']],
	[/^(inventari|cont(ar|eo)|cuento)/, ['contar', 'conta', 'conteo', 'inventario']],
	[/^(vend|venta)/, ['vend', 'venta']],
	[/^cobr/, ['cobr']],
	[/^pag(o|ar|ue)/, ['pag']],
	[/^(imprim|impres)/, ['imprim', 'impres']],
	[/^(clave|contrasen)/, ['contrasen', 'clave']],
	[/^(meser|camarer|mozo)/, ['mozo']],
	[/^(insumo|ingrediente|mercaderia)/, ['mercaderia', 'ingrediente']],
	[/^(kds|comandero|pantalla)$/, ['comandero', 'kds', 'pantalla']],
];

/** Palabras de la consulta, sin las que no dicen nada, en singular y con sus equivalentes. */
function terminos(consulta: string): string[][] {
	const palabras = normalizar(consulta)
		.split(/[\s¿?¡!,;]+/)
		.filter((p) => p.length > 1);
	const utiles = palabras.filter((p) => !PALABRAS_VACIAS.has(p));
	return (utiles.length ? utiles : palabras).map((p) => {
		const singular = p.length > 4 ? p.replace(/(?<=[^aeiou])es$|s$/, '') : p;
		return EQUIVALENTES.find(([forma]) => forma.test(p))?.[1] ?? [singular];
	});
}

function fragmento(texto: string, desde: number): string {
	const inicio = Math.max(0, desde - 40);
	return `...${texto.slice(inicio, inicio + 160)}...`;
}

/**
 * Busca en el índice por sección. Primero van las secciones que tienen todas las palabras;
 * si no hay ninguna, las que tienen alguna.
 */
export async function searchContent(query: string, limit: number = 8): Promise<SearchableItem[]> {
	const palabras = terminos(query);
	if (!palabras.length) return [];

	const secciones = await loadSearchIndex();
	const puntuados = secciones.map(({ item, titulo, lugar, contenido }) => {
		let puntos = 0;
		let presentes = 0;
		let posicion = -1;

		for (const formas of palabras) {
			const enTitulo = formas.some((f) => titulo.includes(f));
			const enLugar = formas.some((f) => lugar.includes(f));
			const veces = formas.reduce((n, f) => n + contenido.split(f).length - 1, 0);
			if (enTitulo || enLugar || veces) presentes++;
			puntos += (enTitulo ? 10 : 0) + (enLugar ? 2 : 0) + Math.min(veces, 4);
			for (const forma of formas) {
				const i = contenido.indexOf(forma);
				if (i >= 0 && (posicion < 0 || i < posicion)) posicion = i;
			}
		}
		return { item, puntos, presentes, posicion };
	});

	const minimo = puntuados.some((p) => p.presentes === palabras.length) ? palabras.length : 1;
	const porPagina = new Map<string, number>();

	return puntuados
		.filter((p) => p.presentes >= minimo)
		.sort((a, b) => b.presentes - a.presentes || b.puntos - a.puntos)
		.filter(({ item }) => {
			const veces = porPagina.get(item.slug ?? item.title) ?? 0;
			porPagina.set(item.slug ?? item.title, veces + 1);
			return veces < 2;
		})
		.slice(0, limit)
		.map(({ item, posicion }) => ({
			title: replaceWithVariables(item.title),
			type: replaceWithVariables(item.type),
			href: `/user-guide${item.slug ? `/${item.slug}` : ''}${item.ancla ? `#${item.ancla}` : ''}`,
			preview:
				posicion >= 0 ? replaceWithVariables(fragmento(item.content ?? '', posicion)) : undefined,
		}));
}
