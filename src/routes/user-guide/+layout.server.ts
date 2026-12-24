import { getMenu } from '$lib/server/manual';

export async function load() {
	return { menu: await getMenu() };
}
