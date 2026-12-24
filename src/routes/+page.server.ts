import { getGuias, getMenu } from '$lib/server/manual';

export async function load() {
	return { guias: await getGuias(), menu: await getMenu() };
}
