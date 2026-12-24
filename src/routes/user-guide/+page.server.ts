import { getGuias } from '$lib/server/manual';

export async function load() {
	return { guias: await getGuias() };
}
