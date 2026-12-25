<script>
    import { asset } from "$app/paths";

	let { shown = $bindable(false), onclick = undefined } = $props();
	let runId = $state(0);
	let wasShown = $state(false);
	let src = $derived(`${asset('confetti.gif')}?run=${runId}`)

	$effect(() => {
		if (!shown) {
			wasShown = false;
			return;
		}

		if (!wasShown) {
			wasShown = true;
			runId++;
		}

		const timer = setTimeout(() => {
			shown = false;
		}, 3500);

		return () => clearTimeout(timer);
	})
</script>

<style>
	.container {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 100;
	}

	.container img {
		width: 100%;
		height: 100%;
	}
</style>

{#if shown}
<div class="container">
	<img src={src} alt="" onclick={onclick}>
</div>
{/if}