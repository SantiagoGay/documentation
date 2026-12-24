<script lang="ts">
	import '../app.css';
	import Navigation from '$lib/components/Navigation.svelte';
	import { initThemeStore } from '$lib/stores/theme';

	let { children } = $props();

	// Inicializar el manejo de temas al montar el componente
	$effect(() => initThemeStore());
</script>

<div class="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white">
	<Navigation />

	<main class="mx-auto w-full max-w-7xl sm:px-4 lg:px-8">
		{@render children()}
	</main>
</div>
