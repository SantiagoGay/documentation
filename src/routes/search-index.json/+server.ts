import { json } from '@sveltejs/kit';
import { getIndiceBusqueda } from '$lib/server/manual';

export const prerender = true;

export async function GET() {
	return json(await getIndiceBusqueda());
}
