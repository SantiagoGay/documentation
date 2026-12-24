import { describe, expect, it } from 'vitest';
import { anclaDeTitulo, renderManual } from './renderManual';

describe('renderManual', () => {
	it('pone ancla en los títulos y devuelve los H2', () => {
		const { html, secciones } = renderManual('## ¿Cómo cerrar la **caja**?\n\n### Detalle');
		expect(html).toContain('<h2 id="como-cerrar-la-caja">');
		expect(secciones).toEqual([{ id: 'como-cerrar-la-caja', titulo: '¿Cómo cerrar la caja?' }]);
	});

	it('no repite anclas cuando dos títulos son iguales', () => {
		const { secciones } = renderManual('## Guardar\n\n## Guardar');
		expect(secciones.map((s) => s.id)).toEqual(['guardar', 'guardar-2']);
	});

	it('convierte los avisos y deja las citas comunes', () => {
		const { html } = renderManual('> [!OJO] No la borres.\n\n> Cita común');
		expect(html).toContain('<div class="aviso aviso-ojo"><p><strong>Ojo:</strong> No la borres.');
		expect(html).toContain('<blockquote>');
	});

	it('avisa si el tipo de aviso no existe', () => {
		expect(() => renderManual('> [!CUIDADO] texto')).toThrow('Aviso desconocido: [!CUIDADO]');
	});

	it('resuelve imágenes, enlaces internos y tablas', () => {
		const { html } = renderManual(
			'![Botón](images/a.webp) [caja](/user-guide/caja) [web](https://a.com)\n\n|a|\n|-|\n|b|',
			'/base',
		);
		expect(html).toContain('src="/base/images/a.webp" alt="Botón" loading="lazy"');
		expect(html).toContain('href="/base/user-guide/caja"');
		expect(html).toContain('href="https://a.com"');
		expect(html).toContain('<div class="table-wrapper"><table>');
	});

	it('arma anclas sin acentos ni signos', () => {
		expect(anclaDeTitulo('  ¿Qué año es, «Ñandú»? ')).toBe('que-ano-es-nandu');
	});
});
