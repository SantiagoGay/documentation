import { error } from '@sveltejs/kit';
import { getPagina, getSlugs } from '$lib/server/manual';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = async () => (await getSlugs()).map((slug) => ({ slug }));

export const load: PageServerLoad = async ({ params }) => {
	const pagina = await getPagina(params.slug);
	if (!pagina) error(404, 'Esta página no existe o cambió de lugar.');
	return { pagina };
};
