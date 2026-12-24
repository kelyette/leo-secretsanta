<script>
    import { asset } from "$app/paths";

	let shown = $state(true);

	setTimeout(() => {
		shown = false;
	}, 3500)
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
	<img src={asset('confetti.gif')} alt="">
</div>
{/if}