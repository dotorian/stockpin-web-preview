import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/bitcoinReceiptProjection.ts
function receipt(snapshot) {
	const [latestReceivedAt, historyReceivedAt] = snapshot.receivedAt;
	if (!snapshot.release || !latestReceivedAt || !historyReceivedAt || !Number.isFinite(Date.parse(latestReceivedAt)) || !Number.isFinite(Date.parse(historyReceivedAt))) return null;
	return Object.freeze({
		latestReceivedAt,
		historyReceivedAt
	});
}
/** One entry-scoped, UI-only in-memory projection. Not a refresh owner, persistent
* store, collector, timer, provider, or transport. It never invokes owner actions.
* Keep this instance across tab mounts. accept(null) disconnects ONLY the current
* source; lastObserved/lastSuccess survive for explicitly historical display.
* Removing the entry loses this ephemeral history; subscription teardown does not.
*/
function createBitcoinReceiptProjection() {
	let state = Object.freeze({
		current: null,
		lastObserved: null,
		lastSuccess: null
	});
	const listeners = /* @__PURE__ */ new Set();
	const getSnapshot = () => state;
	const accept = (snapshot) => {
		if (state.current === snapshot) return;
		const candidate = snapshot ? receipt(snapshot) : null;
		const previous = state.lastSuccess;
		const admitted = candidate && (!previous || Date.parse(candidate.latestReceivedAt) >= Date.parse(previous.latestReceivedAt) && Date.parse(candidate.historyReceivedAt) >= Date.parse(previous.historyReceivedAt)) ? candidate : previous;
		state = Object.freeze({
			current: snapshot,
			lastObserved: snapshot ?? state.lastObserved,
			lastSuccess: admitted
		});
		for (const listener of listeners) listener();
	};
	const subscribe = (listener) => {
		listeners.add(listener);
		return () => {
			listeners.delete(listener);
		};
	};
	return Object.freeze({
		accept,
		getSnapshot,
		subscribe
	});
}
function init_bitcoinReceiptProjection() {
	return (init_bitcoinReceiptProjection = __esmMin((() => {})))();
}
//#endregion
init_bitcoinReceiptProjection();
export { createBitcoinReceiptProjection };
