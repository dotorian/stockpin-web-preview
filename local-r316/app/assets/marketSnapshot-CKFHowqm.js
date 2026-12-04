import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { a as init_portfolio, i as decimalRatioPercent, r as compareDecimalStrings } from "./portfolio-DHKVPylI.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/marketSnapshot.ts
function exact(v, keys) {
	if (Object.keys(v).sort().join(",") !== keys.sort().join(",")) throw fail();
}
function text(v, max) {
	if (typeof v !== "string" || !v.trim() || v.length > max || [...v].some((c) => c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127)) throw fail();
	return v;
}
/** Structural admission only; a provider must separately verify universe membership and data rights. */
function parseMarketSnapshot(input, market, now) {
	const v = object(input);
	exact(v, [
		"market",
		"asOf",
		"sourceLabel",
		"sourceUrl",
		"universeSize",
		"rows"
	]);
	if (![
		"kospi",
		"kosdaq",
		"sp500",
		"nasdaq",
		"nyse"
	].includes(market) || v.market !== market) throw fail();
	const asOf = text(v.asOf, 40), date = Date.parse(asOf), clock = Date.parse(now);
	if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(asOf) || !Number.isFinite(date) || !Number.isFinite(clock) || date > clock || new Date(date).toISOString().slice(0, 19) !== asOf.slice(0, 19)) throw fail();
	const sourceLabel = text(v.sourceLabel, 100), sourceUrl = text(v.sourceUrl, 600);
	let url;
	try {
		url = new URL(sourceUrl);
	} catch {
		throw fail();
	}
	if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) throw fail();
	if (!Number.isSafeInteger(v.universeSize) || Number(v.universeSize) < 1 || Number(v.universeSize) > 5e3 || !Array.isArray(v.rows) || v.rows.length > Number(v.universeSize)) throw fail();
	const seen = /* @__PURE__ */ new Set();
	const rows = v.rows.map((raw) => {
		const row = object(raw);
		exact(row, [
			"symbol",
			"name",
			"sector",
			"marketCap",
			"changePct"
		]);
		const symbol = text(row.symbol, 24);
		if (!/^[A-Z0-9^._-]+$/.test(symbol) || seen.has(symbol)) throw fail();
		seen.add(symbol);
		if (row.marketCap !== null && (typeof row.marketCap !== "string" || !/^[1-9]\d{0,29}$/.test(row.marketCap))) throw fail();
		if (row.changePct !== null && (typeof row.changePct !== "string" || !/^-?(?:0|[1-9]\d{0,5})(?:\.\d{1,12})?$/.test(row.changePct))) throw fail();
		return {
			symbol,
			name: text(row.name, 120),
			sector: text(row.sector, 80),
			marketCap: row.marketCap,
			changePct: row.changePct
		};
	});
	return {
		market,
		asOf,
		sourceLabel,
		sourceUrl,
		universeSize: Number(v.universeSize),
		rows
	};
}
function marketBreadth(snapshot) {
	let up = 0, down = 0, flat = 0;
	for (const row of snapshot.rows) {
		if (row.changePct === null) continue;
		const sign = compareDecimalStrings(row.changePct, "0");
		if (sign > 0) up++;
		else if (sign < 0) down++;
		else flat++;
	}
	const unknown = snapshot.universeSize - up - down - flat;
	return {
		up,
		down,
		flat,
		unknown,
		advancePct: unknown === 0 ? decimalRatioPercent(String(up), String(snapshot.universeSize)) : null
	};
}
/** Floating point is used for geometry only. Original monetary strings are never rounded. */
function marketRectangles(rows) {
	const sorted = rows.filter((row) => row.marketCap !== null).slice().sort((a, b) => {
		const ac = BigInt(a.marketCap), bc = BigInt(b.marketCap);
		return ac === bc ? a.symbol.localeCompare(b.symbol) : ac > bc ? -1 : 1;
	});
	const rectangles = [];
	function split(items, x, y, width, height) {
		if (!items.length) return;
		if (items.length === 1) {
			rectangles.push({
				row: items[0],
				x,
				y,
				width,
				height
			});
			return;
		}
		const total = items.reduce((sum, row) => sum + BigInt(row.marketCap), 0n);
		let amount = 0n, at = 0;
		while (at < items.length - 1 && amount * 2n < total) {
			amount += BigInt(items[at].marketCap);
			at++;
		}
		const fraction = Number(amount) / Number(total);
		if (width >= height) {
			const first = width * fraction;
			split(items.slice(0, at), x, y, first, height);
			split(items.slice(at), x + first, y, width - first, height);
		} else {
			const first = height * fraction;
			split(items.slice(0, at), x, y, width, first);
			split(items.slice(at), x, y + first, width, height - first);
		}
	}
	split(sorted, 0, 0, 100, 100);
	return rectangles;
}
var fail, object;
function init_marketSnapshot() {
	return (init_marketSnapshot = __esmMin((() => {
		init_portfolio();
		fail = () => Error("시장 자료 형식 또는 범위를 확인할 수 없습니다.");
		object = (v) => {
			if (!v || typeof v !== "object" || Array.isArray(v)) throw fail();
			return v;
		};
	})))();
}
//#endregion
export { parseMarketSnapshot as i, marketBreadth as n, marketRectangles as r, init_marketSnapshot as t };
