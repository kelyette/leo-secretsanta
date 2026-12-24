<script lang="ts">
	let opened = $state(false);
</script>

<style>
	.gift-wrap {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgb(184, 54, 54);
		z-index: 100;
	}

	@keyframes open {
		from { opacity: 100%; }
		to   { opacity: 0%; }
	}

	.open {
		animation: open 200ms linear;
		animation-fill-mode: forwards;
	}
</style>

<!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
<div
	class={`gift-wrap ${opened ? "open" : ""}`}
	onclick={() => opened = true }
></div>