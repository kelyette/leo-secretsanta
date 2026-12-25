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
	let showControls = $state(true);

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
		path: 'star.png',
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
		animation: background-anim 20s linear infinite
	}

	.toggles-container {
		position: fixed;
		z-index: 999;
		bottom: 0;
		--toggleWidth: 10rem;
		--toggleMargin: 5px;
		right: calc(var(--toggleShown) * (var(--toggleWidth) + var(--toggleMargin)));
		display: flex;
		flex-direction: row;
	}

	.toggles-toggle {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding-bottom: 5px;
	}
	.toggles-toggle button {
		font-size: 1.5rem;
		border: none;
		border-radius: 1000px;
		aspect-ratio: 1/1;
		padding: 5px;
		height: auto;
		background: white;
	}

	.toggles-toggle button p {
		margin-top: -0.6rem;
	}

	.toggles {
		font-size: 0.9rem;
		display: flex;
		flex-direction: column;
		gap: 5px;
		margin: var(--toggleMargin);
		width: var(--toggleWidth);
		box-sizing: border-box;
	}
	
	.toggles button {
		font-family: inherit;
		background: white;
		border: none;
		border-radius: 20px;
		/* padding: 6px; */
		box-sizing: border-box;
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

<div class="main-container">
	<GiftWrap
		startMusic={() => {if (playMusic) music.play().catch(console.error)}}
		onanimationend={() => { popCatShowOnTop = true; showControls = false }}
	/>
	<Launcher bind:this={launchRef}/>
	<ProfilePic launch={() => launchRef?.launch()}/>
	<PopCat
		path1="popcat-closed.png"
		path2="popcat-open.png"
		pos={{ x: 42, y: 80 }}
		size={{ x: 80 }}
		bind:showOnTop={popCatShowOnTop}
	/>
	<Fih
		path="fish2.png"
		size={{x: 200}}
		pos={{ x: 52, y: 70 }}
		quote="Water which is too pure, has no fih"
	/>
	<Fih
		path="fish1.png"
		size={{x: 200}}
		pos={{ x: 10, y: 2.5 }}
		quote="No human being, however great, or powerful, was ever free as a fih."
	/>
	<Fih
		path="fish3.png"
		size={{x: 200}}
		pos={{ x: 80, y: 20 }}
		quote="Be the fih you want to see in the world"
	/>
	<Fih
		path="fish4.png"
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
			doAnimate={img.path !== 'star.png' || doAnimate}
			rotation={img.rotation}
			rotationAmp={img.rotationAmp}
			effect={img.effect ? effects[img.effect] : undefined}
		/>
	{/each}
	{#if snowEnabled}
	{#each {length: snowCount} as _,i}
		<Snow
			size={roundTo(Math.random() * 5 + 10, 2)}
			baseLeft={roundTo(Math.random() * 100, 2)}
			swayAmp={roundTo(Math.random() + 1, 2)}
			fallDuration={fallDuration}
			fallDelay={roundTo(-Math.random() * fallDuration, 2)}
			swayDelay={roundTo(-Math.random() * fallDuration, 2)}
		/>
	{/each}
	{/if}
	<Title/>
	<div class="toggles-container" style:--toggleShown={showControls ? "0" : "-1"}>
		<div class="toggles-toggle">
			<button onclick={() => showControls = !showControls}>
				<p>{showControls ? ">" : "<"}</p>
			</button>
		</div>
		<div class="toggles">
			<button class="toggle-snow" onclick={() => snowEnabled = !snowEnabled}>
				{snowEnabled ? "Disable" : "Enable"} snow
			</button>
			<button class="toggle-anim" onclick={() => doAnimate = !doAnimate}>
				{doAnimate ? "Reduce" : "Increase"} animations
			</button>
			<button class="toggle-music" onclick={() => {
				playMusic = !playMusic;
				if (!playMusic)
					music.stop();
				else
					music.play().catch(console.error);
			}}
			>
				{playMusic ? "Disable" : "Enable"} music
			</button>
		</div>
	</div>
	<!-- <button class="submit-data" onclick={save}>Save</button> -->
</div>