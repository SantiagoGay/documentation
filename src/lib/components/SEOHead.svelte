<script lang="ts">
	let {
		title,
		description,
		url,
		section = '',
	}: { title: string; description: string; url: string; section?: string } = $props();

	const SITIO = 'https://doc.paxapos.com';
	const direccion = $derived(SITIO + url);
	const datos = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'TechArticle',
			headline: title,
			description,
			url: direccion,
			inLanguage: 'es-AR',
			...(section && { articleSection: section }),
		}).replace(/</g, '\\u003c'),
	);
</script>

<svelte:head>
	<title>{title} | Manual</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={direccion} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={direccion} />
	<meta property="og:image" content="{SITIO}/favicon.png" />
	<meta property="og:locale" content="es_AR" />
	{@html `<script type="application/ld+json">${datos}</script>`}
</svelte:head>
