import { describe, expect, it } from 'vitest';
import alias from '$lib/data/alias.json';
import { getMarkdownFiles } from '$lib/utils/markdownDetector';
import { ICONOS } from '$lib/data/iconos';
import { getGuias, getIndiceBusqueda, getMenu, getPagina } from './manual';

const { entries, markdownFiles } = await getMarkdownFiles();
const slugs = entries.map((e) => e.slug);

describe('manual', () => {
	it('no tiene dos páginas con la misma dirección', () => {
		expect(slugs.filter((s, i) => slugs.indexOf(s) !== i)).toEqual([]);
	});

	it.each(slugs)('%s: un solo título, descripción y sin restos de otras épocas', async (slug) => {
		const pagina = await getPagina(slug);
		const markdown = markdownFiles[slug].content;
		expect(pagina?.titulo).not.toBe('Sin título');
		expect(pagina?.descripcion).toBeTruthy();
		expect(markdown).not.toMatch(/^# /m);
		expect(markdown).not.toMatch(/comercio(?! electrónico)|paxapos(?![/.])/i);
	});

	it('las direcciones viejas llevan a una página que existe y no tapan a ninguna', () => {
		const rotas = Object.entries(alias).filter(
			([vieja, nueva]) => slugs.includes(vieja) || !slugs.includes(nueva),
		);
		expect(rotas).toEqual([]);
	});

	it('cada sección del menú tiene su ícono y el índice abre con las guías', async () => {
		const menu = await getMenu();
		expect(menu.filter((c) => !ICONOS[c.titulo])).toEqual([]);
		expect(menu[0].titulo).toBe('Guías rápidas');
		expect((await getGuias()).every((g) => g.descripcion)).toBe(true);
	});

	it('el buscador apunta a secciones que existen', async () => {
		const indice = await getIndiceBusqueda();
		expect(new Set(indice.map((e) => e.slug)).size).toBe(slugs.length);
		for (const { slug, ancla } of indice) {
			if (ancla) expect((await getPagina(slug))?.html).toContain(`id="${ancla}"`);
		}
	});
});
