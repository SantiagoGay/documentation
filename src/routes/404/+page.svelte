<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Página no encontrada</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="px-4 py-12">
	<h1 class="text-2xl font-bold">Esta página no existe o cambió de lugar</h1>
	<p class="mt-2">
		Buscá arriba lo que necesitás, o entrá al
		<a class="text-teal-700 underline dark:text-blue-300" href="{base}/user-guide"
			>índice del manual</a
		>.
	</p>
</div>
