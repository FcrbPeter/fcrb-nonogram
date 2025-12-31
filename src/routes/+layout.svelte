<script>
	import "../app.css";
	// import favicon from '$lib/assets/favicon.svg'; // commenting out to avoid error if missing
	import Header from "$lib/components/Header.svelte";
	import Footer from "$lib/components/Footer.svelte";

	let { children } = $props();
</script>

<svelte:head>
	<title>Nonogram Master - 邏輯拼圖大師</title>
	<meta
		name="description"
		content="Play Nonogram puzzles online. Learn logic and reveal pixel art. Free logic puzzles. 免費線上邏輯拼圖遊戲，挑戰你的腦力！"
	/>
	<meta property="og:title" content="Nonogram Master - 邏輯拼圖大師" />
	<meta
		property="og:description"
		content="Play Nonogram puzzles online. Learn logic and reveal pixel art. 免費線上邏輯拼圖遊戲。"
	/>
	<meta property="og:type" content="website" />
	<!-- <meta property="og:image" content="https://.../og-image.png" /> -->
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div
	class="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-white selection:bg-slate-900 selection:text-white"
>
	<Header />
	<main class="flex-1 w-full flex flex-col">
		{@render children()}
	</main>
	<Footer />
</div>
