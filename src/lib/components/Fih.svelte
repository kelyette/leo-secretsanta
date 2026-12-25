<script lang="ts">
    import type { Pos } from "#lib/utils.ts";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";
    import { createSound } from "svelte-sound";

	let {
		path,
		size,
		pos,
		quote
	}: {
		path: AssetPath,
		size: { x: number, y?: number },
		pos: Pos,
		quote: string
	} = $props();

	let quoteOpen = $state(false);
	
	const fihSound = createSound(() => ({
		src: '/bubbles.mp3',
		rate: Math.random() * 0.5 + 0.75,
		preload: true
	}))

	const onMouseDown = () => {
		quoteOpen = true;
		fihSound.play().catch(console.error);
	}
</script>

<style>
	.fih {
		position: fixed;
		z-index: 50;
	}
	
	.fih img {
		width: 100%;
		height: 100%;
		animation: animate 1s steps(2, end) infinite;
	}

	@keyframes openquote {
		from {
			max-width: 0%;
			font-size: 0rem;
			padding: 0rem;
		}
		to {
			max-width: 100%;
			font-size: 3.5rem;
			padding: 4rem;
			--button-fontsize: 2.5rem;
		}
	}

	@keyframes animate {
		from { transform: translateY(0px) }
		to { transform: translateY(6px) }
	}

	.quote-container {
		position: fixed;
		top: 0;
		left: 0;
		width: calc(100dvw / var(--zoom));
		height: calc(100dvh / var(--zoom));
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.quote {
		font-family: "Imperial Script", cursive;
		top: 50%;
		left: 50%;
		width: 50rem;
		background: #325439;
		box-shadow: 0px 0px 12px #333;
		border-radius: 1000px;
		animation: openquote 500ms linear;
		animation-fill-mode: forwards;
		box-sizing: border-box;
	}

	.fih img:hover {
		cursor: pointer;
		animation: none;
		transform: scale(110%);
	}

	.quote button {
		font-family: inherit;
		font-size: var(--button-fontsize);
		border: none;
		border-radius: 1000px;
	}
	.quote p {
		margin: 0;
	}
</style>

<div
	class="fih"
	style:top={pos.y}%
	style:left={pos.x}%
	style:width={size.x}px
	style:height={size.y ? `${size.y}px` : "auto"}
>
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<img src={asset(path)} alt={path} onmousedown={onMouseDown}/>
	{#if quoteOpen}
	<div class="quote-container">
		<div class="quote">
			<p>fih says:</p>
			{quote}
			<button onclick={() => quoteOpen = false}>Thanks, fih</button>
		</div>
	</div>
	{/if}
</div>