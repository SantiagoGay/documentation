<script lang="ts">
	import { browser } from '$app/environment';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import BarraLateral from '$lib/components/BarraLateral.svelte';
	import SEOHead from '$lib/components/SEOHead.svelte';
	import { copyToClipboard, highlightTextInHtml } from '$lib/utils/contentUtils';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const pagina = $derived(data.pagina);
	// En el prerender no se puede leer la query: el resaltado se aplica al llegar desde el buscador.
	const resaltar = $derived(browser ? page.url.searchParams.get('highlight') : null);
	const contenido = $derived(resaltar ? highlightTextInHtml(pagina.html, resaltar) : pagina.html);

	let copiado = $state(false);

	async function copiarEnlace(ancla = '') {
		if (!(await copyToClipboard(location.origin + location.pathname + ancla))) return;
		copiado = true;
		setTimeout(() => (copiado = false), 2000);
	}

	function alTocarContenido(e: MouseEvent) {
		const ancla = (e.target as HTMLElement).closest('a.ancla');
		if (ancla) copiarEnlace(ancla.getAttribute('href') ?? '');
	}
</script>

<SEOHead
	title={pagina.titulo}
	description={pagina.descripcion}
	url="/user-guide/{pagina.slug}"
	section={pagina.categoria}
/>

{#if copiado}
	<div role="status" class="fixed top-20 right-4 z-50 rounded-md bg-teal-700 px-4 py-2 text-white">
		Enlace copiado
	</div>
{/if}

<div class="flex flex-col gap-3 px-2 py-3 sm:px-0 sm:py-6 lg:flex-row lg:gap-8">
	<BarraLateral menu={data.menu} actual={pagina.slug} />

	<article
		class="min-w-0 flex-1 overflow-hidden rounded-xl border border-gray-900 bg-white dark:border-gray-700 dark:bg-gray-800"
	>
		<header class="bg-teal-700 px-4 py-4 text-white sm:px-8 sm:py-6 dark:bg-blue-900">
			<div class="flex items-center justify-between gap-3 text-sm">
				<span>{pagina.categoria}</span>
				<button type="button" onclick={() => copiarEnlace()} class="underline">
					Copiar enlace
				</button>
			</div>
			<h1 class="mt-1 text-2xl leading-tight font-bold sm:text-3xl">{pagina.titulo}</h1>
		</header>

		<div class="px-4 py-4 sm:px-8 sm:py-6">
			{#if pagina.secciones.length > 2}
				<nav aria-label="En esta página" class="en-esta-pagina">
					{#each pagina.secciones as seccion (seccion.id)}
						<a href="#{seccion.id}">{seccion.titulo}</a>
					{/each}
				</nav>
			{/if}

			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<div class="markdown-paxapos" onclick={alTocarContenido}>
				{@html contenido}
			</div>
		</div>

		<footer
			class="border-t border-gray-300 px-4 py-4 text-sm sm:px-8 dark:border-gray-700 dark:text-gray-300"
		>
			<div class="flex justify-between gap-4 font-medium text-teal-700 dark:text-blue-300">
				{#if pagina.anterior}
					<a href="{base}/user-guide/{pagina.anterior.slug}">← {pagina.anterior.titulo}</a>
				{:else}
					<a href="{base}/user-guide">← Volver al índice</a>
				{/if}
				{#if pagina.siguiente}
					<a class="text-right" href="{base}/user-guide/{pagina.siguiente.slug}">
						{pagina.siguiente.titulo} →
					</a>
				{/if}
			</div>
			<p class="mt-3 text-gray-600 dark:text-gray-400">
				<a class="underline" href="{base}/api/llm/{pagina.slug}">Versión en texto para IA</a>
			</p>
		</footer>
	</article>
</div>
