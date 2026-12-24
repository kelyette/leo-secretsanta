import fs from 'node:fs/promises';
import type { ImageData } from "#lib/utils.ts";
import type { RequestHandler } from "@sveltejs/kit";

const FILE = 'data/image-data.json';

export const POST: RequestHandler = async ({ request }) => {
	const items = (await request.json()) as ImageData[];
	if (!Array.isArray(items))
		return Response.json({ error: 'Expected array' }, { status: 400 });

	await fs.writeFile(FILE, JSON.stringify(items, null, 2), 'utf-8');
	return Response.json({ ok: true });
}