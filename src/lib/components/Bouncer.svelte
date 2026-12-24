<script lang="ts">
    import type { Pos } from "#lib/utils.ts";
    import type { AssetPath } from "$app/types";

	let {
		path,
		pos: initPos,
		size
	}: {
		path: AssetPath,
		pos?: Pos
		size: { x: number, y?: number } 
	} = $props();

	// svelte-ignore state_referenced_locally
	let pos = { x: initPos?.x ?? 50, y: initPos?.y ?? 0 };
</script>