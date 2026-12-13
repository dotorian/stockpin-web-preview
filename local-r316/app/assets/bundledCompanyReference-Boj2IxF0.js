import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { i as parseMarketSnapshot, t as init_marketSnapshot } from "./marketSnapshot-wOM3XF52.js";
//#region src/features/market/public-reference/personal-heatmap-snapshots/bundledPersonalHeatmap.ts
/** Public-review variant: retained personal observations are not distributed. */
function loadBundledPersonalHeatmap(...args) {
	if (args.length) throw new Error("외부 히트맵 입력은 허용하지 않습니다.");
	return {};
}
//#endregion
//#region src/features/instrument/bundledCompanyReference.ts
function snapshot() {
	if (cached !== void 0) return cached;
	try {
		const input = loadBundledPersonalHeatmap().kospi;
		if (!input || typeof input !== "object" || !("asOf" in input) || typeof input.asOf !== "string") return cached = null;
		const parsed = parseMarketSnapshot(input, "kospi", input.asOf);
		cached = parsed;
		return parsed;
	} catch {
		cached = null;
		return null;
	}
}
/** Reference ticker only. Never replaces a holding/trade identity or acquires data. */
function bundledCompanyReferenceIdentity(position) {
	if (position.market !== "KRX") return null;
	if (/^\d{6}$/.test(position.instrumentId)) return {
		ticker: position.instrumentId,
		kind: "instrument"
	};
	if (position.instrumentId === "DEMO-SAMSUNG") {
		const reference = demoReference["DEMO-SAMSUNG"];
		if (position.name !== reference.name || position.market !== reference.market) return null;
		return {
			ticker: reference.symbol,
			kind: "explicit-demo-reference"
		};
	}
	return null;
}
function bundledCompanyFactsForPosition(position) {
	const symbol = bundledCompanyReferenceIdentity(position)?.ticker ?? null;
	if (symbol === null) return [];
	const data = snapshot(), row = data?.rows.find((item) => item.symbol === symbol && item.name === position.name);
	if (!data || !row) return [];
	const source = data.sourceLabel + " · 보관자료 · 자료묶음 표기시각";
	const facts = [{
		label: "참고 종목 · 보관자료",
		value: row.symbol + " · " + row.name,
		source,
		asOf: data.asOf
	}];
	if (row.sector !== "업종 미확인") facts.push({
		label: "업종 · 회사 참고",
		value: row.sector,
		source,
		asOf: data.asOf
	});
	if (row.marketCap !== null) facts.push({
		label: "시가총액 · 회사 참고",
		value: BigInt(row.marketCap).toLocaleString("ko-KR") + "원",
		source,
		asOf: data.asOf
	});
	return facts;
}
var demoReference, cached;
function init_bundledCompanyReference() {
	return (init_bundledCompanyReference = __esmMin((() => {
		init_marketSnapshot();
		demoReference = Object.freeze({ "DEMO-SAMSUNG": Object.freeze({
			symbol: "005930",
			name: "삼성전자",
			market: "KRX"
		}) });
	})))();
}
//#endregion
export { bundledCompanyReferenceIdentity as n, init_bundledCompanyReference as r, bundledCompanyFactsForPosition as t };
