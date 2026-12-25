<script lang="ts">
    import type { Pos } from "#lib/utils.ts";
    import { asset } from "$app/paths";
    import type { AssetPath } from "$app/types";

	type Projectile = {
		id: number,
		target: Pos,
		src: AssetPath
	}

	let basePos: Pos = { x: 50, y: 50 }
	let finalPos: Pos = { x: 0, y: 0 }
	let items: Projectile[] = $state([]);
	let nextId = $state(0);
	const srcChoices: AssetPath[] = ['dog.webp', 'kitty1.webp', 'kitty2.webp', 'kitty3.webp', 'horse.webp', 'piffy.webp', 'smirk.webp', 'fish1.webp', 'fish2.webp', 'fish3.webp', 'fish4.webp', 'fish5.webp', 'fish6.webp']
	const radius = 400;

	const getRandomTarget = (): Pos => {
		const theta = Math.random() * 6.28;

		return {
			x: Math.cos(theta) * radius,
			y: Math.sin(theta) * radius
		}
	}

	export function launch(): void {
		items.push({
			id: ++nextId,
			target: getRandomTarget(),
			src: srcChoices[Math.floor(Math.random() * srcChoices.length)]
		});
	}

	const remove = (id: number) => {
		items = items.filter((i) => i.id !== id);
	}
</script>

<style>
	@keyframes launch {
		from { top: 50%; left: 50% }
		to { top: var(--target-y); left: var(--target-x); }
	}

	@keyframes rotate {
		0% { rotate: 0deg }
		100% { rotate: 360deg }
	}

	.launcher {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.projectile {
		--size: 60px;
		position: fixed;
		z-index: 0;
		width: var(--size);
		top: calc(50% - (var(--size) / 2));
		left: calc(50% - (var(--size) / 2));
		animation:
			launch 8s linear,
			rotate 1s linear infinite;
		animation-fill-mode: forwards;
	}
</style>

<div class="launcher">
{#each items as item (item.id)}
	<img
		src={asset(item.src)}
		class="projectile"
		onanimationend={() => remove(item.id)}
		style:--target-x="{item.target.x}dvh"
		style:--target-y="{item.target.y}dvh"
		alt="projectile"
	/>
{/each}
</div>