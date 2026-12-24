<script>
	let { size, baseLeft, swayAmp, fallDuration, fallDelay, swayDelay } = $props();
</script>

<style>
	@keyframes fall {
		from { top: 0%; }
		to { top: 100%; }
	}

	@keyframes sway {
		0%   { left: calc(var(--base-left) + var(--amp)); }
		25%  { left: var(--base-left); }
		50%  { left: calc(var(--base-left) - var(--amp)); }
		75%  { left: var(--base-left); }
		100%  { left: calc(var(--base-left) + var(--amp)); }
	}

	.snowflake {
		font-size: var(--size);
		z-index: 999;
		pointer-events: none;
		position: fixed;
		color: #fff;
		user-select: none;
		text-shadow: 0px 0px 1px #8ca9c6;
		animation:
			fall 10s linear var(--fall-delay) infinite,
			sway 4s steps(8, end) var(--sway-delay) infinite;
	}
</style>

<div
	class="snowflake"
		style:--size="{size}px"
		style:--base-left="{baseLeft}%"
		style:--amp="{swayAmp}%"
		style:--fall-duration="{fallDuration}s"
		style:--fall-delay="{fallDelay}s"
		style:--sway-delay="{swayDelay}s"
	>
	❄︎
</div>