<script lang="ts">
    import { type Pos, clamp, roundTo } from "#lib/utils.ts";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";

	let {
		id,
		imagePath,
		pos = $bindable({ x: 0, y: 0 }),
		size,
		doAnimate,
		rotation = 0,
		rotationAmp = 2,
		flipped = false,
		effect,
		onCommit,
	}: {
		id: string,
		imagePath: AssetPath,
		pos: Pos,
		size: { x: number, y?: number },
		doAnimate?: boolean,
		rotation?: number,
		rotationAmp?: number,
		flipped?: boolean,
		effect?: () => void,
		onCommit?: () => void
	} = $props();

	let innerWidth = $state(0);
	let innerHeight = $state(0);
	let dragging = $state(false);

	const delay = -Math.random();

	function onMouseDown(e: PointerEvent) {
		dragging = true;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onMouseMove(e: PointerEvent) {
		if (!dragging || !innerWidth || !innerHeight) return;

		const dxPercent = (e.movementX / innerWidth) * 100;
		const dyPercent = (e.movementY / innerHeight) * 100;
		pos = { 
			x: clamp(roundTo(pos.x + dxPercent, 2), 0, 100),
			y: clamp(roundTo(pos.y + dyPercent, 2), 0, 100)
		}
	}

	function onMouseUp() {
		if (!dragging) return;
		dragging = false;
		onCommit?.();
	}
</script>

<style>
	.image {
		position: fixed;
		z-index: 30;
	}
	
	.animate {
		animation: rotate 1s steps(2, end) var(--delay) infinite;
	}
	
	.image img {
		width: 100%;
		height: 100%;
		rotate: var(--rotation);
	}

	@keyframes rotate {
		0%   { rotate: calc(var(--rotation) - var(--rotation-amp)); }
		50%  { rotate: calc(var(--rotation) + var(--rotation-amp)); }
		100% { rotate: calc(var(--rotation) - var(--rotation-amp)); }
	}
</style>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class={`image ${doAnimate ? "animate" : ""}`}
	style:top={pos.y}%
	style:left={pos.x}%
	style:width={size.x}px
	style:height={size.y ? `${size.y}px` : "auto"}
	style:--rotation={rotation}deg
	style:--rotation-amp={rotationAmp}deg
	style:--delay={delay}s
	style:transform={`scale(${flipped ? "-1" : "1"})`}
	onmousedown={effect}
	// onpointerdown={onMouseDown}
	// onpointermove={onMouseMove}
	// onpointerup={onMouseUp}
	// onpointercancel={onMouseUp}
>
	<img src={asset(imagePath)} alt={id} draggable="false"/>
</div>

<svelte:window
	bind:innerWidth={innerWidth} bind:innerHeight={innerHeight}
/>