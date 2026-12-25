import type { AssetPath } from "$app/types";

export const roundTo =
	(v: number, n: number) => Math.round(v * 10 ** n) / 10 ** n

export const clamp =
	(v: number, min: number, max: number) => Math.max(Math.min(v, max), min)

export type Pos = { x: number, y: number }

export const randomEdgeBiased = (p = 2) => {
	const u = Math.random();
	const offset = 50 * Math.pow(u, 1 / p);
	return roundTo(Math.random() < 0.5 ? 50 - offset : 50 + offset, 2);
}

export type ImageData = {
	path: AssetPath,
	pos: Pos,
	size: { x: number, y?: number },
	rotation?: number,
	rotationAmp?: number,
	flipped?: boolean,
	effect?: string,
}