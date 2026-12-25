<script lang="ts">
	let {
		showControls = $bindable(true),
		snowEnabled = $bindable(true),
		doAnimate = $bindable(true),
		playMusic = $bindable(true),
		music
	} = $props();
</script>

<style>
	.toggles-container {
		position: fixed;
		z-index: 999;
		bottom: 0;
		--toggleWidth: 10rem;
		--toggleMargin: 5px;
		right: calc(var(--toggleShown) * (var(--toggleWidth) + var(--toggleMargin)));
		display: flex;
		flex-direction: row;
	}

	.toggles-toggle {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding-bottom: 5px;
	}

	.toggles-toggle button {
		font-size: 1.5rem;
		border: none;
		border-radius: 1000px;
		aspect-ratio: 1/1;
		padding: 5px;
		height: auto;
		background: white;
	}

	.toggles-toggle button p {
		margin-top: -0.6rem;
	}

	.toggles {
		font-size: 0.9rem;
		display: flex;
		flex-direction: column;
		gap: 5px;
		margin: var(--toggleMargin);
		width: var(--toggleWidth);
		box-sizing: border-box;
	}
	
	.toggles button {
		font-family: inherit;
		background: white;
		border: none;
		border-radius: 20px;
		/* padding: 6px; */
		box-sizing: border-box;
	}.toggles-container {
		position: fixed;
		z-index: 999;
		bottom: 0;
		--toggleWidth: 10rem;
		--toggleMargin: 5px;
		right: calc(var(--toggleShown) * (var(--toggleWidth) + var(--toggleMargin)));
		display: flex;
		flex-direction: row;
	}

	.toggles-toggle {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		padding-bottom: 5px;
	}

	.toggles-toggle button {
		font-size: 1.5rem;
		border: none;
		border-radius: 1000px;
		aspect-ratio: 1/1;
		padding: 5px;
		height: auto;
		background: white;
	}

	.toggles-toggle button p {
		margin-top: -0.6rem;
	}

	.toggles {
		font-size: 0.9rem;
		display: flex;
		flex-direction: column;
		gap: 5px;
		margin: var(--toggleMargin);
		width: var(--toggleWidth);
		box-sizing: border-box;
	}
	
	.toggles button {
		font-family: inherit;
		background: white;
		border: none;
		border-radius: 20px;
		/* padding: 6px; */
		box-sizing: border-box;
	}
</style>

<div class="toggles-container" style:--toggleShown={showControls ? "0" : "-1"}>
	<div class="toggles-toggle">
		<button onclick={() => showControls = !showControls}>
			<p>{showControls ? ">" : "<"}</p>
		</button>
	</div>
	<div class="toggles">
		<button class="toggle-snow" onclick={() => snowEnabled = !snowEnabled}>
			{snowEnabled ? "Disable" : "Enable"} snow
		</button>
		<button class="toggle-anim" onclick={() => doAnimate = !doAnimate}>
			{doAnimate ? "Reduce" : "Increase"} animations
		</button>
		<button class="toggle-music" onclick={() => {
			playMusic = !playMusic;
			if (!playMusic)
				music.stop();
			else
				music.play().catch(console.error);
		}}
		>
			{playMusic ? "Disable" : "Enable"} music
		</button>
	</div>
</div>