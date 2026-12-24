<script lang="ts">
    import { createSound } from "svelte-sound";

	let { startMusic } = $props();
	let opened = $state(false);
	let name = $state("");
	let entered = $state<null | boolean>(null);

	const openSound = createSound(() => ({
		src: 'rock-slide.mp3',
		preload: true
	}))

	const onSubmit = (e: SubmitEvent) => {
		e.preventDefault();
		if (name == "leo") {
			openSound.play().catch(console.error);
			opened = true;
			entered = true;
			startMusic();
		} else
			entered = false;
	}
</script>

<style>
	.gift-wrap {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 200;
	}

	@keyframes openleft {
		from { left: 0%; }
		to   { left: -50%; }
	}

	@keyframes openright {
		from { left: 50%; }
		to   { left: 100%; }
	}

	.left-pane,
	.right-pane {
		z-index: 200;
		background: red;
		position: fixed;
		width: 50%;
		height: 100%;
	}

	.left-pane {
		left: 0%;
	}

	.right-pane {
		left: 50%;
	}

	.open-left {
		animation: openleft 2s linear;
		animation-fill-mode: forwards;
	}

	.open-right {
		animation: openright 2s linear;
		animation-fill-mode: forwards;
	}

	.ui-container {
		position: fixed;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		z-index: 300;
	}

	.form-container {
		z-index: 300;
		flex-grow: 1;
		display: flex;
		justify-content: center;
		flex-direction: column;
	}

	.form-container p {
		margin: 0;
	}

	.info p {
		color: #fff;
		margin: 0;
		font-size: 1.2rem;
	}
</style>

<!-- <div class="gift-wrap" onclick={() => opened = true }>
	<!-- <div class="question-container">
		<input type="text"/>
	</div>
</div> -->
{#if !opened}
<div class="ui-container">
	<div class="form-container">
		<form onsubmit={onSubmit}>
			<input type="text" bind:value={name} placeholder="Name...">
			<button type="submit" disabled={!name || name === ""}>Enter</button>
		</form>
		{#if entered === false}
			<p>get lost lol</p>
		{/if}
	</div>
	<div class="info">
		<p>Use landscape mode!!!</p>
		<p>Best viewed on desktop.</p>
		<p>Try clicking on stuff :p</p>
	</div>
</div>
{/if}
<!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
<div class={`left-pane ${opened ? "open-left" : ""}`} onclick={() => opened = true }></div>
<!-- svelte-ignore a11y_no_static_element_interactions, a11y_click_events_have_key_events -->
<div class={`right-pane ${opened ? "open-right" : ""}`} onclick={() => opened = true }></div>