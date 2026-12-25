<script lang="ts">
    import type { AssetPath } from "$app/types";
    import { createSound, type ReactiveSound } from "svelte-sound";

	let clicks = $state(0);

	const sounds: AssetPath[] = ['merry-christmas1.mp3', 'merry-christmas2.mp3', 'merry-christmas3.mp3'];

	const merrySounds: ReactiveSound[] = sounds.map((s) => createSound(() => ({
		src: '/' + s,
		preload: true
	})))

	const onClick = () => {
		let sound = merrySounds[0];
		if (clicks >= 2 && Math.random() > 0.5)
			sound = merrySounds[1 + Math.floor(Math.random() * 2)];
		clicks++;
		sound.play().catch(console.error);
	}
</script>

<style>
	.title-box {
		position: fixed;
		z-index: 50;
		top: 15%;
		width: 100%;
		display: flex;
		justify-content: center;
		pointer-events: none;
	}

	h1.title {
		pointer-events: all;
		margin: 0;
		user-select: none;
		color: #fff;
		font-size: 4rem;
		rotate: -2deg;
		animation: title-anim 1.5s steps(4, end) infinite;
	}

	@keyframes title-anim {
		0%   { transform: rotate(-1deg) scale(1); }
		50%  { transform: rotate(1deg) scale(1.1); }
		100% { transform: rotate(-1deg) scale(1.05); }
	}
</style>

<div class="title-box">
	<h1 class="title" onclick={onClick}>Merry christmas Leo!!!!!</h1>
</div>