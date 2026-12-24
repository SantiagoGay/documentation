import { Marked, type Tokens } from 'marked';

export interface Seccion {
	id: string;
	titulo: string;
}

/** Avisos disponibles en el markdown: `> [!OJO] texto`. */
const AVISOS: Record<string, { clase: string; rotulo: string }> = {
	DONDE: { clase: 'aviso-donde', rotulo: 'Dónde' },
	LISTO: { clase: 'aviso-listo', rotulo: 'Quedó bien si' },
	OJO: { clase: 'aviso-ojo', rotulo: 'Ojo' },
	DATO: { clase: 'aviso-dato', rotulo: 'Dato' },
};

export function textoPlano(html: string): string {
	return html
		.replace(/<[^>]*>/g, '')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, '&')
		.trim();
}

/** Ancla de un título: minúsculas, sin acentos ni signos, con guiones. */
export function anclaDeTitulo(titulo: string): string {
	return titulo
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/**
 * Convierte el markdown de una página en HTML: anclas en los títulos, avisos, tablas con scroll
 * e imágenes diferidas. Devuelve también los H2, para el índice de la página.
 */
export function renderManual(markdown: string, base = ''): { html: string; secciones: Seccion[] } {
	const secciones: Seccion[] = [];
	const usadas = new Map<string, number>();

	const marked = new Marked({
		renderer: {
			heading({ tokens, depth }: Tokens.Heading) {
				const contenido = this.parser.parseInline(tokens);
				const titulo = textoPlano(contenido);
				const ancla = anclaDeTitulo(titulo);
				const veces = (usadas.get(ancla) ?? 0) + 1;
				usadas.set(ancla, veces);
				const id = veces > 1 ? `${ancla}-${veces}` : ancla;
				if (depth === 2) secciones.push({ id, titulo });
				return `<h${depth} id="${id}">${contenido}<a class="ancla" href="#${id}" aria-label="Enlace a esta sección">#</a></h${depth}>\n`;
			},
			blockquote({ tokens }: Tokens.Blockquote) {
				const cuerpo = this.parser.parse(tokens);
				const tipo = cuerpo.match(/^<p>\[!([A-Z]+)\]\s*/);
				if (!tipo) return `<blockquote>\n${cuerpo}</blockquote>\n`;
				const aviso = AVISOS[tipo[1]];
				if (!aviso) throw new Error(`Aviso desconocido: [!${tipo[1]}]`);
				return `<div class="aviso ${aviso.clase}"><p><strong>${aviso.rotulo}:</strong> ${cuerpo.slice(tipo[0].length)}</div>\n`;
			},
			image({ href, text }: Tokens.Image) {
				return `<img src="${href}" alt="${text}" loading="lazy" decoding="async">`;
			},
		},
	});

	const html = (marked.parse(markdown, { async: false }) as string)
		.replace(/<table>/g, '<div class="table-wrapper"><table>')
		.replace(/<\/table>/g, '</table></div>')
		.replace(/src="images\//g, 'src="/images/')
		.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`);

	return { html, secciones };
}
