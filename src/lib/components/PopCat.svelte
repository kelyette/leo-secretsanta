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
		resetTime = 400
	}: {
		path1: AssetPath,
		path2: AssetPath,
		pos: Pos,
		size: { x: number, y?: number },
		resetTime?: number
	} = $props();

	let click = $state(false);
	let clickCount = $state(0);
	let scaleX = $derived<1 | -1>(pos.x > 50 ? -1 : 1);
	const milestoneRate = 25;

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
	}

	const onClick = () => {
		if (click) return;
		click = true;
		clickSound.play().catch(console.error)
		clickCount++;
		if (reachedMilestone())
			yaySound.play().catch(console.error);
		moveRandom();
		setTimeout(() => click = false, resetTime)
	}
</script>

<style>
	.click-image {
		position: fixed;
		z-index: 60;
	}

	.click-image img {
		width: 100%;
		height: 100%;
		transform: scaleX(var(--scaleX));
	}

	.click-counter p {
		margin: 0;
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
>
	{#if !click}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<img src={asset(path1)} alt="" onclick={onClick}>
	{:else}
	<img src={asset(path2)} alt="">
	{/if}
</div>
{#if clickCount > 0}
<div class="click-counter">
	<p>Pop counter: {clickCount}</p>
</div>
{/if}
<Confetti shown={reachedMilestone()}/>
{#if reachedMilestone()}
<div class="milestone-container">
	<div>
		<h1>Reached {clickCount} pops!!!!</h1>
	</div>
</div>
{/if}