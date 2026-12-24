import { base } from '$app/paths';
import alias from '$lib/data/alias.json';
import { replaceWithVariables } from '$lib/helpers/textReplacer';
import { getMarkdownFiles } from '$lib/utils/markdownDetector';
import { renderManual, textoPlano, type Seccion } from './renderManual';

export interface EnlaceManual {
	slug: string;
	titulo: string;
}

export interface ModuloMenu extends EnlaceManual {
	hijos: EnlaceManual[];
}

export interface CategoriaMenu {
	titulo: string;
	modulos: ModuloMenu[];
}

export interface PaginaManual extends EnlaceManual {
	categoria: string;
	descripcion: string;
	html: string;
	secciones: Seccion[];
	anterior: EnlaceManual | null;
	siguiente: EnlaceManual | null;
}

export interface EntradaBusqueda {
	slug: string;
	ancla: string;
	title: string;
	type: string;
	content: string;
}

/** Nombre visible de cada carpeta: el mismo que tiene la sección en el menú del sistema. */
const NOMBRES: Record<string, string> = {
	'Guias rapidas': 'Guías rápidas',
	'Medios de Pago': 'Cobros electrónicos',
	Compras: 'Compras y pagos',
	Configuracion: 'Configuración',
	'Biblioteca de Drivers': 'Drivers de impresoras',
};

/**
 * En GitHub Pages la marca se conoce al compilar. En Docker quedan los placeholders y los
 * reemplaza nginx (ver nginx-runtime.conf).
 */
function conMarca(texto: string): string {
	return replaceWithVariables(texto, process.env.PUBLIC_BRAND_NAME, process.env.PUBLIC_SYSTEM_URL);
}

export async function getMenu(): Promise<CategoriaMenu[]> {
	const { moduleCategories } = await getMarkdownFiles();
	const enlace = (m: { slug: string; title: string }) => ({
		slug: m.slug,
		titulo: conMarca(m.title),
	});
	return moduleCategories.map((c) => ({
		titulo: NOMBRES[c.title] ?? c.title,
		modulos: c.modules.map((m) => ({ ...enlace(m), hijos: (m.children ?? []).map(enlace) })),
	}));
}

/** Las guías por tarea (primera carpeta), que abren el índice. */
export async function getGuias(): Promise<Array<EnlaceManual & { descripcion: string }>> {
	const { markdownFiles } = await getMarkdownFiles();
	const guias = (await getMenu()).find((c) => c.titulo === 'Guías rápidas');
	return (guias?.modulos ?? []).map(({ slug, titulo }) => ({
		slug,
		titulo,
		descripcion: conMarca(markdownFiles[slug].seo.description),
	}));
}

export async function getSlugs(): Promise<string[]> {
	const { entries } = await getMarkdownFiles();
	return [...entries.map((e) => e.slug), ...Object.keys(alias)];
}

/**
 * Una dirección vieja (alias.json) muestra la página que la reemplazó, sin redirigir: así
 * siguen andando los enlaces con ancla que hay en la app. El canonical apunta a la nueva.
 */
export async function getPagina(direccion: string): Promise<PaginaManual | null> {
	const slug = (alias as Record<string, string>)[direccion] ?? direccion;
	const { markdownFiles } = await getMarkdownFiles();
	const archivo = markdownFiles[slug];
	if (!archivo) return null;

	const orden = (await getMenu()).flatMap((c) =>
		c.modulos.flatMap((m) =>
			[m, ...m.hijos].map(({ slug, titulo }) => ({ slug, titulo, categoria: c.titulo })),
		),
	);
	const i = orden.findIndex((p) => p.slug === slug);
	const vecino = (j: number) =>
		orden[j]?.categoria === orden[i].categoria
			? { slug: orden[j].slug, titulo: orden[j].titulo }
			: null;

	const { html, secciones } = renderManual(conMarca(archivo.content), base);
	return {
		slug,
		titulo: orden[i].titulo,
		categoria: orden[i].categoria,
		descripcion: conMarca(archivo.seo.description),
		html,
		secciones,
		anterior: vecino(i - 1),
		siguiente: vecino(i + 1),
	};
}

/** Índice de búsqueda: una entrada por sección, para que el resultado lleve al lugar exacto. */
export async function getIndiceBusqueda(): Promise<EntradaBusqueda[]> {
	const { markdownFiles } = await getMarkdownFiles();
	const paginas = await Promise.all(Object.keys(markdownFiles).map(getPagina));

	return paginas.flatMap((pagina) => {
		if (!pagina) return [];
		return pagina.html.split(/(?=<h2 id=")/).flatMap((parte) => {
			const h2 = parte.match(/^<h2 id="([^"]+)">(.*?)<a class="ancla"/);
			const cuerpo = parte
				.replace(/^<h2.*?<\/h2>/, '')
				.replace(/<a class="ancla".*?<\/a>/g, '')
				.replace(/<\/(p|li|td|th|h\d|div)>/g, ' $&');
			const content = textoPlano(cuerpo).replace(/\s+/g, ' ');
			if (!h2 && !content) return [];
			return {
				slug: pagina.slug,
				ancla: h2?.[1] ?? '',
				title: h2 ? `${pagina.titulo} › ${textoPlano(h2[2])}` : pagina.titulo,
				type: pagina.categoria,
				content,
			};
		});
	});
}
