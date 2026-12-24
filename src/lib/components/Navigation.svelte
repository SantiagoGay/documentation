<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { base } from '$app/paths';
	import { loadSearchIndex, searchContent, type SearchableItem } from '$lib/helpers/constants';
	import { toggleTheme } from '$lib/stores/theme';

	let consulta = $state('');
	let resultados: SearchableItem[] = $state([]);
	let abierto = $state(false);
	let elegido = $state(0);
	let caja: HTMLElement;

	const enlace = (r: SearchableItem) => {
		const [ruta, ancla] = r.href.split('#');
		return `${base}${ruta}?highlight=${encodeURIComponent(consulta.trim())}${ancla ? `#${ancla}` : ''}`;
	};

	async function buscar() {
		const pedido = consulta;
		const encontrados = await searchContent(pedido, 8);
		if (pedido !== consulta) return;
		resultados = encontrados;
		elegido = 0;
		abierto = pedido.trim().length > 1;
	}

	function alTeclear(e: KeyboardEvent) {
		if (e.key === 'Escape') abierto = false;
		if (!abierto || !resultados.length) return;
		if (e.key === 'Enter') {
			goto(enlace(resultados[elegido]));
		} else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			const paso = e.key === 'ArrowDown' ? 1 : -1;
			elegido = (elegido + paso + resultados.length) % resultados.length;
		}
	}

	afterNavigate(() => {
		abierto = false;
		consulta = '';
	});
</script>

<svelte:window
	onclick={(e) => {
		if (!caja.contains(e.target as Node)) abierto = false;
	}}
/>

<nav
	class="sticky top-0 z-50 border-b border-gray-900 bg-white dark:border-gray-700 dark:bg-gray-900"
>
	<div class="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 sm:px-4 lg:px-8">
		<a href="{base}/user-guide" class="flex-shrink-0 font-bold sm:text-xl">
			📚<span class="sr-only sm:not-sr-only"> Manual</span>
		</a>

		<div class="relative mx-auto w-full max-w-xl" bind:this={caja}>
			<input
				type="search"
				placeholder="Buscar: cerrar caja, cargar gasto…"
				aria-label="Buscar en el manual"
				class="w-full rounded-xl border border-gray-900 bg-white px-4 py-2.5 text-base text-gray-900 placeholder-gray-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/30 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
				bind:value={consulta}
				onfocus={loadSearchIndex}
				oninput={buscar}
				onkeydown={alTeclear}
			/>

			{#if abierto}
				<div
					class="absolute top-full right-0 left-0 mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-gray-900 bg-white shadow-xl dark:border-gray-600 dark:bg-gray-800"
				>
					{#each resultados as r, i (r.href)}
						<a
							href={enlace(r)}
							class="block border-b border-gray-200 px-4 py-3 last:border-b-0 hover:bg-teal-50 dark:border-gray-700 dark:hover:bg-gray-700 {i ===
							elegido
								? 'bg-teal-50 dark:bg-gray-700'
								: ''}"
						>
							<span class="block font-semibold">{r.title}</span>
							{#if r.preview}
								<span class="mt-0.5 line-clamp-2 block text-sm text-gray-600 dark:text-gray-300">
									{r.preview}
								</span>
							{/if}
						</a>
					{:else}
						<p class="px-4 py-3 text-gray-600 dark:text-gray-300">
							No hay resultados. Probá con una sola palabra, por ejemplo «caja».
						</p>
					{/each}
				</div>
			{/if}
		</div>

		<button
			type="button"
			onclick={toggleTheme}
			aria-label="Cambiar entre modo claro y oscuro"
			class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-gray-900 hover:border-teal-600 hover:text-teal-700 dark:border-gray-700 dark:hover:border-blue-500"
		>
			<svg
				class="h-5 w-5"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path class="dark:hidden" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
				<path
					class="hidden dark:block"
					d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
				/>
			</svg>
		</button>
	</div>
</nav>
