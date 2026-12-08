import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { t as require_jsx_runtime } from "./jsx-runtime-dIOOiOwr.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/bitcoin-public/BitcoinFearGreedEducation.tsx
/** Original Korean explanation based on provider methodology; not a return claim. */
function BitcoinFearGreedEducation() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "어떻게 만드나요?" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"가격 변동성, 거래량·가격 흐름, 소셜 반응, 비트코인 점유율, 검색 동향을 종합합니다. 설문조사는 제작기관이 현재 중단한 항목입니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "어떻게 읽나요?" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"0에 가까울수록 공포, 100에 가까울수록 탐욕을 뜻합니다. 비트코인의 투자심리이며 주식시장 전체의 평가나 적정가격은 아닙니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "투자할 때는?" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"급등을 쫓아 사거나 하락에 놀라 팔기 전에 내 판단이 분위기에 치우쳤는지 점검하는 참고자료입니다. 낮다고 곧 오르거나 높다고 곧 내리는 것은 아닙니다. 이 지표만으로 수익 개선을 보장할 근거는 확인되지 않았습니다."
		] })
	] });
}
var import_jsx_runtime;
function init_BitcoinFearGreedEducation() {
	return (init_BitcoinFearGreedEducation = __esmMin((() => {
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/bitcoin-public/parser.ts
function receiptTime(s) {
	const n = Date.parse(s);
	if (!Number.isFinite(n) || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(s) || ![new Date(n).toISOString(), iso(n)].includes(s)) bad();
	return n;
}
function strictJson(raw) {
	let i = 0;
	const space = () => {
		while (i < raw.length && /[\x20\t\r\n]/.test(raw[i])) i++;
	};
	const string = () => {
		const start = i++;
		while (i < raw.length) {
			const c = raw[i++];
			if (c === "\\") i++;
			else if (c === "\"") return JSON.parse(raw.slice(start, i));
		}
		return bad();
	};
	const value = (depth) => {
		if (depth > 12) bad();
		space();
		const c = raw[i];
		if (c === "\"") {
			string();
			return;
		}
		if (c === "{" || c === "[") {
			i++;
			space();
			const end = c === "{" ? "}" : "]", keys = /* @__PURE__ */ new Set();
			if (raw[i] === end) {
				i++;
				return;
			}
			while (i < raw.length) {
				if (c === "{") {
					if (raw[i] !== "\"") bad();
					const k = string();
					if (keys.has(k)) bad();
					keys.add(k);
					space();
					if (raw[i++] !== ":") bad();
				}
				value(depth + 1);
				space();
				if (raw[i] === end) {
					i++;
					return;
				}
				if (raw[i++] !== ",") bad();
				space();
			}
			bad();
		}
		const m = /^(?:null|true|false|-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)/.exec(raw.slice(i));
		if (!m) bad();
		i += m[0].length;
	};
	value(0);
	space();
	if (i !== raw.length) bad();
	return JSON.parse(raw);
}
function object(v, keys) {
	if (!v || typeof v !== "object" || Array.isArray(v) || Object.keys(v).sort().join(",") !== keys.sort().join(",")) bad();
	return v;
}
function uint(v, max) {
	if (typeof v !== "string" || !/^(0|[1-9][0-9]*)$/.test(v) || v.length > 12) bad();
	const n = Number(v);
	if (!Number.isSafeInteger(n) || n > max) bad();
	return n;
}
function parseBitcoinResponse(raw, received, mode) {
	const now = receiptTime(received);
	if (typeof raw !== "string" || new TextEncoder().encode(raw).length > (mode === "latest" ? 8192 : 4194304)) bad();
	const p = object(strictJson(raw), [
		"name",
		"data",
		"metadata"
	]);
	if (p.name !== "Fear and Greed Index" || object(p.metadata, ["error"]).error !== null || !Array.isArray(p.data) || p.data.length < 1 || p.data.length > (mode === "latest" ? 1 : 2e4)) bad();
	let previous = "9999-99-99", nextUpdateAt = null;
	const rows = p.data.map((v, index) => {
		const hasTtl = !!v && typeof v === "object" && Object.hasOwn(v, "time_until_update");
		const r = object(v, [
			"value",
			"value_classification",
			"timestamp",
			...hasTtl ? ["time_until_update"] : []
		]);
		const value = uint(r.value, 100), seconds = uint(r.timestamp, 253402300799);
		if (seconds === 0 || seconds * 1e3 > now || typeof r.value_classification !== "string" || !Object.hasOwn(FEAR_LABELS, r.value_classification)) bad();
		const asOf = iso(seconds * 1e3), day = asOf.slice(0, 10);
		if (day >= previous) bad();
		previous = day;
		if (hasTtl) {
			if (index !== 0) bad();
			const ttl = uint(r.time_until_update, 172800);
			nextUpdateAt = iso(Math.floor(now / 1e3) * 1e3 + ttl * 1e3);
		} else if (mode === "latest") bad();
		return Object.freeze({
			value,
			classification: r.value_classification,
			asOf
		});
	});
	return Object.freeze({
		rows: Object.freeze(rows),
		observedAt: received,
		nextUpdateAt
	});
}
var FEAR_LABELS, bad, iso;
function init_parser() {
	return (init_parser = __esmMin((() => {
		FEAR_LABELS = {
			"Extreme Fear": true,
			Fear: true,
			Neutral: true,
			Greed: true,
			"Extreme Greed": true
		};
		bad = () => {
			throw Error("invalid-bitcoin-response");
		};
		iso = (ms) => new Date(ms).toISOString().replace(".000Z", "Z");
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/bitcoin-public/adapter.ts
async function verified(c, url, mode) {
	if (c.url !== url) throw Error("source-url");
	if (c.status !== 200) throw Error("HTTP " + c.status);
	receiptTime(c.receivedAt);
	const bytes = new TextEncoder().encode(c.raw);
	if (bytes.length > (mode === "latest" ? 8192 : 4194304)) throw Error("body-limit");
	const digest = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), (b) => b.toString(16).padStart(2, "0")).join("");
	if (!/^[a-f0-9]{64}$/.test(c.sha256) || digest !== c.sha256) throw Error("sha256-mismatch");
	return parseBitcoinResponse(c.raw, c.receivedAt, mode);
}
/** Official terms permit attributed display/commercial use, not impersonation.
* Runtime owns no broker/credentials/storage or scheduler. Receipt is capture time,
* never browser mount time. Full source responses are admitted atomically. */
async function assembleBitcoinRelease(latest, history) {
	const [q, h] = await Promise.all([verified(latest, BITCOIN_LATEST_URL, "latest"), verified(history, BITCOIN_HISTORY_URL, "history")]);
	const current = q.rows[0], matching = h.rows.find((r) => r.asOf === current.asOf);
	if (!matching || matching.value !== current.value || matching.classification !== current.classification || h.rows[0].asOf !== current.asOf) throw Error("inconsistent-latest-history");
	const quote = Object.freeze({
		kind: "alternative_bitcoin_fng_v1",
		sourceUrl: BITCOIN_SOURCE,
		...current,
		observedAt: new Date(receiptTime(q.observedAt)).toISOString().replace(/\.\d{3}Z$/, "Z"),
		nextUpdateAt: q.nextUpdateAt
	});
	return Object.freeze({
		kind: "bitcoin-public-frozen-v1",
		quote,
		rows: h.rows,
		latestSha256: latest.sha256,
		historySha256: history.sha256,
		historyReceivedAt: history.receivedAt
	});
}
/** Failed candidate never destroys the previously admitted release. */
async function updateBitcoinState(previous, latest, history) {
	try {
		const release = await assembleBitcoinRelease(latest, history), old = previous.release;
		if (old && (release.quote.asOf < old.quote.asOf || release.quote.observedAt < old.quote.observedAt || receiptTime(release.historyReceivedAt) < receiptTime(old.historyReceivedAt))) throw Error("older-release");
		return {
			release,
			error: null
		};
	} catch (e) {
		return {
			release: previous.release,
			error: e instanceof Error ? e.message : "bitcoin-supply-failed"
		};
	}
}
/** Feed quote/rows/now/error/historyError to existing FearGreedDetails.
* Attribution and frozen/stale indicator must remain visibly adjacent. */
function bitcoinProps(state, now) {
	const t = receiptTime(now), q = state.release?.quote ?? null;
	const future = !!q && (Date.parse(q.observedAt) > t || Date.parse(q.asOf) > t || Date.parse(state.release.historyReceivedAt) > t);
	const stale = !!q && (future || t - Date.parse(q.asOf) > 1296e5 || t > Date.parse(q.nextUpdateAt) + 3e5);
	return {
		quote: future ? null : q,
		rows: future ? [] : state.release?.rows ?? [],
		now,
		error: future ? "기기 시각보다 미래인 자료입니다." : state.error,
		historyError: state.error,
		stale,
		frozen: true,
		attribution: BITCOIN_ATTRIBUTION,
		title: "비트코인 공포·탐욕",
		receivedAt: state.release?.quote.observedAt ?? null
	};
}
var BITCOIN_SOURCE, BITCOIN_LATEST_URL, BITCOIN_HISTORY_URL, BITCOIN_ATTRIBUTION;
function init_adapter() {
	return (init_adapter = __esmMin((() => {
		init_parser();
		BITCOIN_SOURCE = "https://alternative.me/crypto/fear-and-greed-index/";
		BITCOIN_LATEST_URL = "https://api.alternative.me/fng/?limit=1&format=json";
		BITCOIN_HISTORY_URL = "https://api.alternative.me/fng/?limit=0&format=json";
		BITCOIN_ATTRIBUTION = Object.freeze({
			label: "Alternative.me",
			href: BITCOIN_SOURCE,
			placement: "immediately-next-to-data",
			scope: "Bitcoin only; 0 Extreme Fear – 100 Extreme Greed"
		});
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/bitcoin-public/BitcoinPublicGauge.css
function init_BitcoinPublicGauge() {
	return (init_BitcoinPublicGauge = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/bitcoin-public/BitcoinPublicGauge.css?v=2f98facd3579d276ce4c22d9aee850d5fa38643f9dddaf7d48a8ea07b418b6db";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
export { init_adapter as a, init_BitcoinFearGreedEducation as c, bitcoinProps as i, BITCOIN_HISTORY_URL as n, updateBitcoinState as o, BITCOIN_LATEST_URL as r, BitcoinFearGreedEducation as s, init_BitcoinPublicGauge as t };
