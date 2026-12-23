import { copyFileSync, mkdirSync, watch } from "node:fs";

// 原生 ES 模块直接交给宿主加载，noname 由游戏提供。
const output = new URL("../../../apps/core/extension/humball/", import.meta.url);
const files = ["info.json", "src/skill.js", "src/extension.js"];
mkdirSync(output, { recursive: true });
for (const file of files) {
	const source = new URL(file, import.meta.url);
	const destination = new URL(file.split("/").pop(), output);
	const copy = () => copyFileSync(source, destination);
	copy();
	if (process.argv.includes("--watch")) {
		watch(source, copy);
	}
}
