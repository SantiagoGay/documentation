<script lang="ts">
	import IndiceManual from '$lib/components/IndiceManual.svelte';
	import SEOHead from '$lib/components/SEOHead.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<SEOHead
	title="Manual de usuario"
	description="Qué tocar para vender, cerrar la caja, controlar el stock y cargar gastos, paso a paso."
	url="/user-guide"
/>

<IndiceManual guias={data.guias} menu={data.menu} />
