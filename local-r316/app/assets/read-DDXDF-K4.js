import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { r as isUTCReceivedAt } from "./publicObservationTime-3JHocHJK.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/vix-public-snapshot/observation.json
var observation_default;
function init_observation() {
	return (init_observation = __esmMin((() => {
		observation_default = {
			schema: "cboe-vix-daily-snapshot-v1",
			source: "https://cdn-api.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv",
			receivedAt: "2026-11-22T03:17:34.853965+00:00",
			csvSha256: "2a3b180ffb268b7805c17567c0ac7787c74898b0d99f62f550be67eafffd1c16",
			observations: [{
				"date": "2026-11-19",
				"close": "28.440000"
			}, {
				"date": "2026-11-20",
				"close": "35.890000"
			}]
		};
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/vix-public-snapshot/read.ts
function record(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function sourceDate(value) {
	if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const date = /* @__PURE__ */ new Date(value + "T00:00:00.000Z");
	return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
/** Validates a bundled observation; does not grant licensing or live-feed rights. */
function readVixSnapshot(value) {
	if (!record(value) || value.schema !== "cboe-vix-daily-snapshot-v1" || value.source !== "https://cdn-api.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv" || !isUTCReceivedAt(value.receivedAt) || typeof value.csvSha256 !== "string" || !/[a-f0-9]{64}/.test(value.csvSha256) || value.csvSha256.length !== 64 || !Array.isArray(value.observations) || value.observations.length !== 2) return null;
	const observations = [];
	for (const row of value.observations) {
		if (!record(row) || !sourceDate(row.date) || row.date > value.receivedAt.slice(0, 10) || typeof row.close !== "string" || row.close.length > 32 || !/^(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.close) || !Number.isFinite(Number(row.close)) || Number(row.close) <= 0) return null;
		observations.push(Object.freeze({
			date: row.date,
			close: row.close
		}));
	}
	if (observations[0].date >= observations[1].date) return null;
	return Object.freeze({
		previous: observations[0],
		latest: observations[1],
		receivedAt: value.receivedAt
	});
}
var VIX_DAILY_SOURCE;
function init_read() {
	return (init_read = __esmMin((() => {
		VIX_DAILY_SOURCE = "https://cdn-api.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv";
	})))();
}
//#endregion
export { observation_default as a, init_observation as i, init_read as n, readVixSnapshot as r, VIX_DAILY_SOURCE as t };
