<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import type { CategoriaMenu, ModuloMenu } from '$lib/server/manual';

	let { menu, actual }: { menu: CategoriaMenu[]; actual: string } = $props();

	const paginas = (modulos: ModuloMenu[]) => modulos.flatMap((m) => [m, ...m.hijos]);
</script>

<nav aria-label="Páginas del manual" class="lg:w-64 lg:flex-shrink-0">
	<select
		aria-label="Ir a otra página"
		class="w-full rounded-md border border-gray-900 bg-white px-3 py-2 text-gray-900 lg:hidden dark:border-gray-600 dark:bg-gray-800 dark:text-white"
		value={actual}
		onchange={(e) => goto(`${base}/user-guide/${e.currentTarget.value}`)}
	>
		{#each menu as categoria (categoria.titulo)}
			<optgroup label={categoria.titulo}>
				{#each paginas(categoria.modulos) as pagina (pagina.slug)}
					<option value={pagina.slug}>{pagina.titulo}</option>
				{/each}
			</optgroup>
		{/each}
	</select>

	<div
		class="sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-gray-900 bg-white p-3 lg:block dark:border-gray-700 dark:bg-gray-800"
	>
		{#each menu as categoria (categoria.titulo)}
			<details open={paginas(categoria.modulos).some((p) => p.slug === actual)}>
				<summary
					class="cursor-pointer rounded-md px-2 py-1.5 text-sm font-semibold text-gray-800 hover:bg-teal-50 hover:text-teal-700 dark:text-gray-200 dark:hover:bg-gray-700"
				>
					{categoria.titulo}
				</summary>
				<ul class="mb-2 ml-2 border-l border-gray-300 pl-2 dark:border-gray-600">
					{#each paginas(categoria.modulos) as pagina (pagina.slug)}
						<li>
							<a
								href="{base}/user-guide/{pagina.slug}"
								aria-current={pagina.slug === actual ? 'page' : undefined}
								class="block rounded-md px-2 py-1 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 aria-[current=page]:bg-teal-50 aria-[current=page]:font-semibold aria-[current=page]:text-teal-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:aria-[current=page]:bg-blue-900 dark:aria-[current=page]:text-blue-100"
							>
								{pagina.titulo}
							</a>
						</li>
					{/each}
				</ul>
			</details>
		{/each}
	</div>
</nav>
