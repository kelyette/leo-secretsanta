<script lang="ts">
	import "#lib/index.css"
	import Snow from "#lib/components/Snow.svelte";
    import Title from "#lib/components/Title.svelte";
    import GiftWrap from "#lib/components/GiftWrap.svelte";
    import Image from "#lib/components/Image.svelte";
	import { roundTo, type ImageData } from "#lib/utils.ts";
    import Fih from "#lib/components/Fih.svelte";
    import PopCat from "#lib/components/PopCat.svelte";
    import { createSound } from "svelte-sound";
    import ProfilePic from "#lib/components/ProfilePic.svelte";
    import Launcher from "#lib/components/Launcher.svelte";
	import { onMount } from "svelte";
    import Toggles from "#lib/components/Toggles.svelte";

	let imgs = $state<ImageData[]>();

	onMount(async () => {
		const res = await fetch('/image-data.json');
		if (res.ok)
			imgs = await res.json();
	})

	/*async function save() {
		status = 'Saving...';
		const res = await fetch('/imgs', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(imgs)
		})
	}*/

	const snowCount = 100;
	const fallDuration = 10;
	let snowEnabled = $state(true);
	let doAnimate = $state(true);
	let popCatShowOnTop = $state(false);
	let launchRef: Launcher | undefined;
	let playMusic = $state(true);
	let canPlayMusic = $state(false);
	let showControls = $state(true);
	let wrapShown = $state(true);

	const snowInfo = Array.from({ length: snowCount }, () => ({
		size: roundTo(Math.random() * 5 + 10, 2),
		baseLeft: roundTo(Math.random() * 100, 2),
		swayAmp: roundTo(Math.random() + 1, 2),
		fallDuration: fallDuration,
		fallDelay: roundTo(-Math.random() * fallDuration, 2),
		swayDelay: roundTo(-Math.random() * fallDuration, 2),
	}))

	const music = createSound(() => ({
		src: '/music.mp3',
		volume: 0.2,
		loop: true,
		preload: true
	}));

	const boom = createSound(() => ({
		src: '/vine-boom.mp3',
		preload: true
	}));

	const hohoho = createSound(() => ({
		src: '/hohoho.mp3',
		preload: true
	}))

	const effects: Record<string, () => void> = {
		boom: () => { boom.play().catch(console.error)},
		hohoho: () => { hohoho.play().catch(console.error) }
	};
	
	/* console.log(JSON.stringify(Array.from({ length: 50 }, (_, i): ImageData => { return {
		path: 'star.webp',
		pos: { x: 50, y: 50 },
		size: { x: roundTo(Math.random() * 15 + 20, 2) },
		rotation: roundTo(Math.random() * 360, 2),
		rotationAmp: roundTo(Math.random() * 10 + 15, 2)
	}}))) */
</script>

<style>
	@keyframes background-anim {
		100% { background-position: 100%; }
	}

	.main-container {
		width: 100%;
		height: 100%;
		--color1: #4d2e2e;
		--color2: #325439;
		background-image: repeating-linear-gradient(
			-70deg,
			var(--color1),
			var(--color1) 1rem,
			var(--color2) 1rem,
			var(--color2) 2rem
		);
		background-size: 200% 200%;
	}

	.background-anim {
		animation: background-anim 20s linear infinite
	}

	/* .submit-data {
		position: fixed;
		right: 0;
		bottom: 0;
	} */
</style>

<svelte:head>
	<meta name="viewport" content="width=device-width, height=device-height, initial-scale=1"/>
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
	<link href="https://fonts.googleapis.com/css2?family=Henny+Penny&family=Imperial+Script&display=swap" rel="stylesheet">
</svelte:head>

<div class={`main-container ${doAnimate ? 'background-anim' : ''}`}>
	{#if wrapShown}
	<GiftWrap
		startMusic={() => { if (playMusic) music.play().catch(console.error); showControls = false; canPlayMusic = true }}
		onanimationend={() => { popCatShowOnTop = true }}
		bind:shown={wrapShown}
	/>
	{/if}
	<Launcher bind:this={launchRef}/>
	<ProfilePic launch={() => launchRef?.launch()}/>
	<PopCat
		path1="popcat-closed.webp"
		path2="popcat-open.webp"
		pos={{ x: 42, y: 80 }}
		size={{ x: 80 }}
		bind:showOnTop={popCatShowOnTop}
	/>
	<Fih
		path="fish2.webp"
		size={{x: 200}}
		pos={{ x: 52, y: 70 }}
		quote="Water which is too pure, has no fih"
	/>
	<Fih
		path="fish1.webp"
		size={{x: 200}}
		pos={{ x: 10, y: 2.5 }}
		quote="No human being, however great, or powerful, was ever free as a fih."
	/>
	<Fih
		path="fish3.webp"
		size={{x: 200}}
		pos={{ x: 80, y: 20 }}
		quote="Be the fih you want to see in the world"
	/>
	<Fih
		path="fish4.webp"
		size={{x: 200}}
		pos={{ x: 0, y: 70 }}
		quote="There are only two ways to live your life. One is as though nothing is a miracle. The other is as fih."
	/>
	{#each imgs as img, i}
		<Image
			id={i.toString()}
			imagePath={img.path}
			bind:pos={img.pos}
			size={img.size}
			doAnimate={img.path !== 'star.webp' || doAnimate}
			rotation={img.rotation}
			rotationAmp={img.rotationAmp}
			effect={img.effect ? effects[img.effect] : undefined}
		/>
	{/each}
	{#if snowEnabled}
	{#each snowInfo as snowflake}
		<Snow
			size={snowflake.size}
			baseLeft={snowflake.baseLeft}
			swayAmp={snowflake.swayAmp}
			fallDuration={fallDuration}
			fallDelay={snowflake.fallDelay}
			swayDelay={snowflake.swayDelay}
		/>
	{/each}
	{/if}
	<Title/>
	<Toggles
		bind:showControls={showControls}
		bind:snowEnabled={snowEnabled}
		bind:doAnimate={doAnimate}
		bind:playMusic={playMusic}
		canPlayMusic={canPlayMusic}
		music={music}
	/>
	<!-- <button class="submit-data" onclick={save}>Save</button> -->
</div>