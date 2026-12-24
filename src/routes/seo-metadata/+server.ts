import { json } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';
import { getMenu } from '$lib/server/manual';

export const prerender = true;

const SITIO = 'https://doc.paxapos.com';

export const GET: RequestHandler = async () => {
	const paginas = (await getMenu()).flatMap((c) => c.modulos.flatMap((m) => [m, ...m.hijos]));

	return json({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'PaxaPOS Documentation',
		applicationCategory: 'BusinessApplication',
		operatingSystem: 'Web Browser, Windows, macOS, Linux',
		description: 'Manual de uso del sistema: ventas, caja, stock, compras y gastos',
		inLanguage: 'es-AR',
		targetRegion: 'Argentina',
		documentation: {
			url: SITIO,
			userGuide: `${SITIO}/user-guide`,
			llmEndpoints: paginas.map((p) => `${SITIO}/api/llm/${p.slug}`),
		},
		lastUpdated: new Date().toISOString(),
	});
};
