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
		top: 10%;
		width: 100%;
		display: flex;
		justify-content: center;
	}

	h1.title {
		user-select: none;
		color: #fff;
		text-shadow: 0px 0px 4px #898989;
		font-size: 52px;
		rotate: -2deg;
		animation: title-anim 1.5s steps(4, end) infinite;
	}

	h1.title:hover {
		transform: scale(110%, 110%);
	}

	@keyframes title-anim {
		0%   { font-size: 56px; rotate: -1deg; }
		50%  { font-size: 59px; rotate: 1deg; }
		100% { font-size: 56px; rotate: -1deg; }
	}
</style>

<div class="title-box">
	<h1 class="title" onclick={onClick}>Merry christmas Leo!!!!!</h1>
</div>