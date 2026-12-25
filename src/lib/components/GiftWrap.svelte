<script lang="ts">
    import { createSound } from "svelte-sound";

	let {
		startMusic,
		onanimationend,
		shown = $bindable(true)
	 } = $props();
	let opened = $state(false);
	let name = $state("");
	let entered = $state<null | boolean>(null);

	const openSound = createSound(() => ({
		src: 'rock-slide.mp3',
		preload: true
	}))

	const onSubmit = (e: SubmitEvent) => {
		e.preventDefault();
		if (name.trim().toLowerCase() == "leo") {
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
		from { transform: translateX(0%); }
		to   { transform: translateX(-100%); }
	}

	@keyframes openright {
		from { transform: translateX(0%); }
		to   { transform: translateX(100%); }
	}

	.left-pane,
	.right-pane {
		z-index: 200;
		background: rgb(156, 37, 37);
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

	.form-container form * {
		font-size: max(16px, 1.1rem);
		font-family: inherit;
	}

	.form-container form input {
		border-radius: 20px;
		padding: 8px;
		border: none;
		outline: none;
	}

	.form-container form button {
		border-radius: 20px;
		height: 100%;
		background: white;
		border: none;
	}

	.form-container p {
		margin: 0;
	}

	.info {
		text-align: center;
	}
	.info p {
		color: #fff;
		margin: 0;
		font-size: 1.2rem;
	}
</style>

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
		<p>Best viewed on desktop</p>
		<p>Volume up!</p>
		<p>Try clicking on stuff :p</p>
		<p>Disclaimer: graphic design isn't my thing</p>
	</div>
</div>
{/if}
<div
	class={`left-pane ${opened ? "open-left" : ""}`}
	onclick={() => opened = true }
	onanimationend={() => { onanimationend(); shown = false }}
></div>
<div
	class={`right-pane ${opened ? "open-right" : ""}`}
	onclick={() => opened = true }
></div>