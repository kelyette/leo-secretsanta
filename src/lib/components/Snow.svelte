<script>
	let { size, baseLeft, swayAmp, fallDuration, fallDelay, swayDelay } = $props();
</script>

<style>
	@keyframes fall {
		from { top: 0%; }
		to { top: 100%; }
	}

	@keyframes fall {
		0%   { transform: translate(var(--amp), 0vh); }
		25%  { transform: translate(0, 25vh); }
		50%  { transform: translate(calc(-1 * var(--amp)), 50vh); }
		75%  { transform: translate(0, 75vh); }
		100% { transform: translate(var(--amp), 100vh); }
	}

	.snowflake {
		font-size: var(--size);
		z-index: 999;
		pointer-events: none;
		position: fixed;
		color: #fff;
		user-select: none;
		left: var(--base-left);
		animation:
			/* fall 10s linear var(--fall-delay) infinite, */
			fall 10s linear var(--sway-delay) infinite;
	}
</style>

<div
	class="snowflake"
		style:--size="{size}px"
		style:--base-left="{baseLeft}%"
		style:--amp="{swayAmp*10}px"
		style:--fall-duration="{fallDuration}s"
		style:--fall-delay="{fallDelay}s"
		style:--sway-delay="{swayDelay}s"
	>
	❄︎
</div>