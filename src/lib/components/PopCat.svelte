<script lang="ts">
    import type { Pos } from "#lib/utils.ts";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
	import { createSound } from "svelte-sound";
    import Confetti from "./Confetti.svelte";

	let {
		path1,
		path2,
		pos,
		size,
		resetTime = 400,
		showOnTop = $bindable(false)
	}: {
		path1: AssetPath,
		path2: AssetPath,
		pos: Pos,
		size: { x: number, y?: number },
		resetTime?: number
		showOnTop?: boolean
	} = $props();

	let click = $state(false);
	let clickCount = $state(0);
	let scaleX = $derived<1 | -1>(pos.x > 50 ? -1 : 1);
	let milestoneTimer: ReturnType<typeof setTimeout> | null = $state(null);
	const milestoneRate = 20;
	let milestoneShown = $state(false);

	const reachedMilestone = () => (
		clickCount && clickCount % milestoneRate == 0 || false
	)

	const clickSound = createSound(() => ({
		src: '/pop.mp3',
		preload: true,
		maxVoices: 10
	}))

	const yaySound = createSound(() => ({
		src: '/yaaay.mp3',
		preload: true
	}))

	const moveRandom = () => {
		pos = {
			x: Math.random() * 90,
			y: Math.random() * 90
		}
		if (pos.x > 92 && pos.y > 92)
			moveRandom();
	}

	const onClick = () => {
		if (click) return;
		click = true;
		clickSound.play().catch(console.error)
		clickCount++;
		if (reachedMilestone()) {
			milestoneShown = true;
			yaySound.play().catch(console.error);
			milestoneTimer = setTimeout(() => milestoneShown = false, 4000);
		}
		moveRandom();
		setTimeout(() => click = false, resetTime)
	}

	const nextMilestone = () => (
		clickCount - (clickCount % milestoneRate) + milestoneRate
	)
</script>

<style>
	.click-image {
		position: fixed;
		z-index: var(--zindex);
	}

	.click-image img {
		width: 100%;
		height: 100%;
		transform: scaleX(var(--scaleX));
	}

	.click-counter p {
		margin: 0;
		font-size: 1.3rem;
	}

	.milestone-container {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.milestone-container div {
		background: #325439;
		border-radius: 99px;
		padding: 10px;
		box-shadow: 0px 0px 10px #333;
	}
</style>

<svelte:head>
	{#each [path1, path2] as img}
		<link rel="preload" as="image" href={asset(img)}>
	{/each}
</svelte:head>

<div
	class="click-image"
	style:top={pos.y}%
	style:left={pos.x}%
	style:width={size.x}px
	style:height={size.y}px
	style:--scaleX={scaleX}
	style:--zindex={showOnTop ? 1000 : 60}
>
	{#if !click}
	<img src={asset(path1)} alt="" onclick={onClick}>
	{:else}
	<img src={asset(path2)} alt="">
	{/if}
</div>
{#if clickCount > 0}
<div class="click-counter">
	<p>Pop counter: {clickCount} / {nextMilestone()}</p>
</div>
{/if}
<Confetti
	shown={reachedMilestone() && milestoneShown}
	onclick={() => milestoneShown = false }
/>
{#if reachedMilestone() && milestoneShown}
<div class="milestone-container" onclick={() => milestoneShown = false}>
	<div>
		<h1>Reached {clickCount} pops!!!!</h1>
	</div>
</div>
{/if}