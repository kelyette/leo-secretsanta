import fs from 'node:fs/promises';
import type { PageServerLoad } from "./$types";
import type { ImageData } from '#lib/utils.ts';

const FILE = 'data/image-data.json';

export const load: PageServerLoad = async () => {
	try {
		const raw = await fs.readFile(FILE, 'utf-8');
		return { imgs: JSON.parse(raw) as ImageData[] };
	} catch (e) {
		return { imgs: [] as ImageData[] };
	}
}