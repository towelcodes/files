import type { D1Database, ExportedHandler, R2Bucket } from "@cloudflare/workers-types";
import { D1FilesRepo } from "../../src/lib/server/d1-files-repo";

interface Env {
	bucket: R2Bucket;
	db: D1Database;
}

const R2_CHUNK = 1000;
const D1_CHUNK = 100;

function chunk<T>(items: T[], size: number): T[][] {
	const out: T[][] = [];
	for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
	return out;
}

export default {
	async scheduled(_event, env) {
		const repo = new D1FilesRepo(env.db);
		const expired = await repo.listExpired(Date.now());
		if (expired.length === 0) return;

		for (const keys of chunk(expired.map((f) => f.key), R2_CHUNK)) {
			await env.bucket.delete(keys);
		}
		for (const group of chunk(expired, D1_CHUNK)) {
			await env.db.batch(
				group.map((f) => env.db.prepare(`DELETE FROM files WHERE key = ?`).bind(f.key)),
			);
		}

		console.log(`[cron] deleted ${expired.length} expired file(s)`);
	},
} satisfies ExportedHandler<Env>;
