<script lang="ts">
	import { base } from '$app/paths';
	import { ICONOS } from '$lib/data/iconos';
	import type { CategoriaMenu } from '$lib/server/manual';

	interface Guia {
		slug: string;
		titulo: string;
		descripcion: string;
	}

	let { guias, menu }: { guias: Guia[]; menu: CategoriaMenu[] } = $props();
</script>

<div class="px-3 py-4 sm:px-0 sm:py-8">
	<h1 class="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
		¿Qué necesitás hacer?
	</h1>
	<p class="mt-1 text-gray-700 dark:text-gray-300">
		Elegí una guía o buscá arriba lo que querés resolver.
	</p>

	<ul class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
		{#each guias as guia (guia.slug)}
			<li>
				<a
					href="{base}/user-guide/{guia.slug}"
					class="block h-full rounded-xl border border-gray-900 bg-white p-4 hover:border-teal-600 hover:bg-teal-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-blue-500 dark:hover:bg-gray-700"
				>
					<span class="font-semibold text-teal-700 dark:text-blue-300">{guia.titulo}</span>
					<span class="mt-1 block text-sm text-gray-700 dark:text-gray-300">
						{guia.descripcion}
					</span>
				</a>
			</li>
		{/each}
	</ul>

	<h2 class="mt-10 text-xl font-bold text-gray-900 dark:text-white">
		Pantalla por pantalla, en el orden del menú
	</h2>

	<div class="mt-4 gap-6 sm:columns-2 lg:columns-3">
		{#each menu as categoria (categoria.titulo)}
			<section class="mb-6 break-inside-avoid">
				<h3
					class="flex items-center gap-2 border-b border-gray-900 pb-1 font-semibold text-gray-900 dark:border-gray-600 dark:text-white"
				>
					<svg
						class="h-5 w-5 text-teal-600 dark:text-blue-400"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true">{@html ICONOS[categoria.titulo] ?? ''}</svg
					>
					{categoria.titulo}
				</h3>
				<ul class="mt-1">
					{#each categoria.modulos.flatMap((m) => [m, ...m.hijos]) as modulo (modulo.slug)}
						<li>
							<a
								href="{base}/user-guide/{modulo.slug}"
								class="block py-1.5 text-gray-800 hover:text-teal-700 hover:underline sm:py-1 sm:text-sm dark:text-gray-200 dark:hover:text-blue-300"
							>
								{modulo.titulo}
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</div>
