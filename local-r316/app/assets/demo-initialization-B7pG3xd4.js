import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/web-runtime/journal/demo-initialization.mjs
/** Browser-demo composition only. Uses the existing command protocol, never native IPC or durable storage.
* Only a previously uninitialized repository is eligible; an intentionally empty or populated store is preserved.
* @param {import('./protocol.mjs').Command} command
* @param {readonly {title:string,body:string,recordDate:string}[]} examples
*/
async function initializeDemoJournal(command, examples) {
	let seededCount = 0;
	try {
		if (!Array.isArray(examples) || examples.length === 0) return {
			status: "skipped",
			seededCount
		};
		if ((await command({ op: "open_cached" })).kind !== "uninitialized") return {
			status: "existing",
			seededCount
		};
		let opened = await command({ op: "initialize" });
		if (opened.kind !== "opened" || opened.notes.length !== 0 || opened.revision !== "0") return {
			status: "existing",
			seededCount
		};
		for (const example of examples) {
			const saved = await command({
				op: "save",
				storeId: opened.storeId,
				expectedRevision: opened.revision,
				noteId: null,
				title: "예시 · " + example.title,
				body: example.body,
				recordDate: example.recordDate
			});
			if (saved.kind !== "saved") return {
				status: seededCount ? "partial" : "unavailable",
				seededCount
			};
			seededCount++;
			opened = {
				kind: "opened",
				storeId: saved.storeId,
				revision: saved.revision,
				notes: saved.notes
			};
		}
		return {
			status: "seeded",
			seededCount
		};
	} catch {
		return {
			status: seededCount ? "partial" : "unavailable",
			seededCount
		};
	}
}
function init_demo_initialization() {
	return (init_demo_initialization = __esmMin((() => {})))();
}
//#endregion
init_demo_initialization();
export { initializeDemoJournal };
