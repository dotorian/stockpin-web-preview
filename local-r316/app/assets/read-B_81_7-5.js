import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/cnn-archive-snapshot/observation.json
var observation_default;
function init_observation() {
	return (init_observation = __esmMin((() => {
		observation_default = {
			schema: "cnn-public-archive-snapshot-v1",
			sourceKind: "public_archive_snapshot",
			publisher: "whit3rabbit/fear-greed-data",
			claimedUnderlying: "CNN equity Fear and Greed",
			commit: "ee75caab1282a1a390b01e560f29e88985a5dd90",
			scoreRaw: "9.67368421052632",
			ratingRaw: "extreme fear",
			sourceDate: "2026-11-20",
			sourceAt: "2026-11-20T23:59:52+00:00",
			receivedAt: "2026-11-22T05:24:41.959435+00:00",
			sources: [{
				"name": "fear-greed.csv",
				"url": "https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/ee75caab1282a1a390b01e560f29e88985a5dd90/fear-greed.csv",
				"receivedAt": "2026-11-22T05:24:41.696779+00:00",
				"sha256": "c9abdf6a3654d8b5e21d479f14c69a566241c1290de04e85c5c84b386b4e71ba"
			}, {
				"name": "cnn_output.json",
				"url": "https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/ee75caab1282a1a390b01e560f29e88985a5dd90/json/cnn_output.json",
				"receivedAt": "2026-11-22T05:24:41.959435+00:00",
				"sha256": "bd1025d1047bd8012dc44da68ebdd9288e4b8010f91ed45958b340d1c2141cfd"
			}],
			directCnnVerified: false,
			independentExactValueVerified: false,
			autoRefresh: false,
			change: null
		};
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/cnn-archive-snapshot/read.ts
/** Bundled archive only; not an authentication API for caller-provided data. */
function loadCnnArchive(..._input) {
	if (_input.length !== 0) return null;
	const ratings = {
		"extreme fear": "극도의 공포",
		fear: "공포",
		neutral: "중립",
		greed: "탐욕",
		"extreme greed": "극도의 탐욕"
	};
	const score = observation_default.scoreRaw, rating = observation_default.ratingRaw;
	if (typeof score !== "string" || !/^\d+(?:\.\d+)?$/.test(score) || !Number.isFinite(Number(score)) || Number(score) > 100 || !Object.hasOwn(ratings, rating)) return null;
	if (!/^\d{4}-\d{2}-\d{2}$/.test(observation_default.sourceDate) || !Number.isFinite(Date.parse(observation_default.sourceAt)) || !Number.isFinite(Date.parse(observation_default.receivedAt)) || new Date(observation_default.sourceAt).toISOString().slice(0, 10) !== observation_default.sourceDate) return null;
	return {
		...observation_default,
		sources: observation_default.sources.map((source) => ({ ...source })),
		displayScore: Number(Number(score).toFixed(2)),
		displayRating: ratings[rating]
	};
}
function init_read() {
	return (init_read = __esmMin((() => {
		init_observation();
	})))();
}
//#endregion
export { loadCnnArchive as n, init_read as t };
