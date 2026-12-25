<script lang="ts">
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import { createSound, type ReactiveSound } from "svelte-sound";

	let { launch }: { launch: () => void } = $props();

	const baseSize = 200;
	const sizeMult = 1.1;
	const pity = 20;
	let size = $state(baseSize);
	let clicks = $state(0);

	const meowList: AssetPath[] = ['meow1.mp3', 'meow2.mp3', 'meow3.mp3', 'meow4.mp3', 'meow5.mp3', 'meow6.mp3'] 
	const sounds: ReactiveSound[] = meowList.map((path) => createSound(() => ({
		src: `/${path}`,
		preload: true
	})));

	const boomSound = createSound(() => ({
		src: '/vine-boom.mp3',
		preload: true
	}));

	const playRandomMeow = () => {
		setTimeout(() => {
			size = baseSize;
		}, 200);
		size = baseSize * sizeMult;
		if (clicks > 10 && (clicks % pity == 0 || Math.random() > 0.95))
			return boomSound.play().catch(console.error);
		const rand = Math.floor(Math.random() * sounds.length);
		sounds[rand].play().catch(console.error);
	}

	const onClick = () => {
		if (size != baseSize) return;
		playRandomMeow();
		launch();
		clicks++;
	}
</script>

<style>
	@keyframes animate {
		0% { transform: scale(var(--scale)) rotate(-8deg) }
		50% { transform: scale(var(--scalebase)) rotate(8deg) }
		100% { transform: scale(var(--scale)) rotate(-8deg) }
	}

	.image {
		--scale: 1.05;
		--scalebase: 1;
		animation: animate 3s ease-in-out infinite;
		border-radius: 200px;
		position: fixed;
		top: calc(50% - (var(--size) / 2));
		left: calc(50% - (var(--size) / 2));
		width: var(--size);
		height: var(--size);
	}

	.image:hover {
		--scale: 1.1;
		--scalebase: 1.05;
		cursor: pointer;
	}
</style>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<img
	class="image"
	src={asset('pfp.webp')}
	alt="pfp"
	onmousedown={onClick}
	style:--size={size}px
>