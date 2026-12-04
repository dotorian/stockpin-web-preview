import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { c as init_AppIcon, i as AppIcon } from "./tooltip-layout-CyQKX25P.js";
import { n as init_rotate_ccw, t as RotateCcw } from "./rotate-ccw-C7HQHlIF.js";
import { n as init_WidgetMetricHelp, t as WidgetMetricHelp } from "./WidgetMetricHelp-Co4wh-ln.js";
import { t as init_reference_line_chart } from "./reference-line-chart-BG-QJcBN.js";
import { r as referenceDrawingNeedsFocusReturn } from "./referenceChartAnnotations-BL3kqg8V.js";
import { n as init_referenceLineEngine, r as referenceKeyboardPoint, t as createReferenceLineChart } from "./referenceLineEngine-BLS0bvhb.js";
import { a as MarketDataHelp, c as init_MarketNamedPanel, i as MarketAverageHelp, o as init_MarketDataHelp, r as init_IconButton, s as MarketNamedPanel, t as CloseButton } from "./IconButton-BEIOrUOp.js";
import { a as VolatilityDial, c as init_useSvgReferenceLines, i as SentimentDial, l as useSvgReferenceLines, o as init_SentimentDial, r as smoothIndexChart, s as init_reference_rate_details, t as init_smoothChartPath } from "./smoothChartPath-Dm23wyO-.js";
//#region ../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/heart.mjs
var __iconData, Heart;
function init_heart() {
	return (init_heart = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "heart",
			size: 24,
			node: [["path", {
				d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
				key: "mvr1a0"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		Heart = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/referenceChangeDisplay.ts
/** Display-only: retain nonzero direction when two decimal places cannot show magnitude.
* Source numbers and provider comparison dates are never changed by this formatter.
*/
function signedReferenceChange(value, digits = 2) {
	if (!Number.isFinite(value)) return "미확인";
	const absolute = Math.abs(value), sign = value > 0 ? "+" : value < 0 ? "-" : "";
	const threshold = 10 ** -digits;
	return sign + (absolute > 0 && absolute < threshold ? `<${threshold.toFixed(digits)}` : new Intl.NumberFormat("ko-KR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(absolute));
}
/** KRW current values are integral; other pairs have two places, with honest sub-unit labels. */
function referenceCurrentValue(value, digits) {
	if (!Number.isFinite(value) || value < 0) return "미확인";
	if (value > 0 && value < 10 ** -digits) return `<${(10 ** -digits).toFixed(digits)}`;
	return new Intl.NumberFormat("ko-KR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(value);
}
function init_referenceChangeDisplay() {
	return (init_referenceChangeDisplay = __esmMin((() => {})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/reference-rates-table.css
function init_reference_rates_table() {
	return (init_reference_rates_table = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/reference-rates-table.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/market-interests.ts
function uniqueRootKeys(raw) {
	const keys = /* @__PURE__ */ new Set();
	let depth = 0;
	for (let i = 0; i < raw.length; i++) {
		const char = raw[i];
		if (char === "\"") {
			const start = i++;
			while (i < raw.length && raw[i] !== "\"") {
				if (raw[i] === "\\") i++;
				i++;
			}
			if (i >= raw.length) throw new Error("Invalid interest JSON");
			let next = i + 1;
			while (/\s/.test(raw[next] ?? "") && next < raw.length) next++;
			if (depth === 1 && raw[next] === ":") {
				const key = JSON.parse(raw.slice(start, i + 1));
				if (keys.has(key)) throw new Error("Duplicate interest field");
				keys.add(key);
			}
		} else if (char === "{" || char === "[") depth++;
		else if (char === "}" || char === "]") depth--;
	}
}
function createMarketInterestStore(storage, allowedIds) {
	const allowed = new Set(allowedIds);
	const listeners = /* @__PURE__ */ new Set();
	const key = "stockpin.market.interests.v1";
	let baseline = null;
	let error = storage ? null : "unavailable";
	let initialIds = [];
	if (storage) {
		try {
			baseline = storage.getItem(key);
		} catch {
			error = "unavailable";
		}
		if (!error && baseline !== null) try {
			uniqueRootKeys(baseline);
			const value = JSON.parse(baseline);
			if (!value || typeof value !== "object" || Array.isArray(value)) error = "corrupt";
			else {
				const record = value;
				if (typeof record.version === "number" && Number.isInteger(record.version) && record.version > 1) error = "future";
				else if (record.version !== 1 || Object.keys(record).length !== 2 || !Array.isArray(record.ids) || !record.ids.every((id) => typeof id === "string" && allowed.has(id)) || new Set(record.ids).size !== record.ids.length) error = "corrupt";
				else initialIds = [...record.ids];
			}
		} catch {
			error = "corrupt";
		}
	}
	let snapshot = Object.freeze({
		ids: Object.freeze(initialIds),
		writable: error === null,
		durable: error === null,
		error
	});
	return {
		getSnapshot: () => snapshot,
		subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		toggle(id) {
			if (!allowed.has(id)) return false;
			const ids = snapshot.ids.includes(id) ? snapshot.ids.filter((item) => item !== id) : [...snapshot.ids, id];
			let persisted = false;
			let nextError = snapshot.error;
			if (snapshot.writable && storage) {
				try {
					if (storage.getItem(key) !== baseline) nextError = "conflict";
				} catch {
					nextError = "unavailable";
				}
				if (!nextError) {
					const nextRaw = JSON.stringify({
						version: 1,
						ids
					});
					try {
						storage.setItem(key, nextRaw);
						if (storage.getItem(key) !== nextRaw) nextError = "write_failed";
						else {
							baseline = nextRaw;
							persisted = true;
						}
					} catch {
						nextError = "write_failed";
					}
				}
			}
			snapshot = Object.freeze({
				ids: Object.freeze(ids),
				writable: nextError === null,
				durable: persisted,
				error: nextError
			});
			for (const listener of [...listeners]) listener();
			return persisted;
		}
	};
}
function init_market_interests() {
	return (init_market_interests = __esmMin((() => {})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/useReferenceInterests.ts
function useReferenceInterests(ids) {
	const [store] = (0, import_react$5.useState)(() => {
		let storage = null;
		try {
			if (typeof window !== "undefined") storage = window.localStorage;
		} catch {}
		return createMarketInterestStore(storage, ids);
	});
	const snapshot = (0, import_react$5.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
	const [attempted, setAttempted] = (0, import_react$5.useState)(false);
	const onToggle = (id) => {
		setAttempted(true);
		store.toggle(id);
	};
	const message = snapshot.error && (attempted || snapshot.error !== "unavailable" || typeof window !== "undefined") ? {
		future: "새 버전의 관심 목록입니다. 저장된 목록은 그대로 유지합니다.",
		corrupt: "관심 목록을 읽지 못했습니다. 저장된 내용은 그대로 유지합니다.",
		unavailable: "관심 저장소를 사용할 수 없습니다. 선택은 이번 화면에만 적용됩니다.",
		conflict: "다른 창에서 관심 목록이 바뀌었습니다. 이번 선택은 저장하지 않았습니다.",
		write_failed: "관심 목록 저장을 확인하지 못했습니다. 이번 선택은 저장 완료가 아닙니다."
	}[snapshot.error] : null;
	return {
		snapshot,
		interest: {
			ids: snapshot.ids,
			onToggle
		},
		message
	};
}
var import_react$5;
function init_useReferenceInterests() {
	return (init_useReferenceInterests = __esmMin((() => {
		import_react$5 = require_react();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceFx.ts
function record$2(x) {
	return typeof x === "object" && x !== null && !Array.isArray(x);
}
function exact$1(x, keys) {
	return Object.keys(x).length === keys.length && keys.every((k) => Object.hasOwn(x, k));
}
function scaled(x) {
	if (typeof x !== "string" || x.length > 24 || !/^\d+(?:\.\d{1,12})?$/.test(x)) throw Error();
	const [a, b = ""] = x.split(".");
	const n = BigInt(a) * 10n ** 12n + BigInt(b.padEnd(12, "0"));
	if (n <= 0n || n > 10n ** 21n) throw Error();
	return n;
}
function cross(krw, usd) {
	const numerator = krw * 10n ** 8n;
	let q = numerator / usd;
	const r = numerator % usd;
	if (r * 2n > usd || r * 2n === usd && q % 2n !== 0n) q++;
	return `${q / 10n ** 8n}.${(q % 10n ** 8n).toString().padStart(8, "0")}`.replace(/\.?0+$/, "");
}
function decodeFx(x, now = Date.now()) {
	try {
		if (!record$2(x) || !exact$1(x, fields) || x.kind !== "ecb_reference_cross_v1" || x.sourceUrl !== "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml?845827e3bb04489375cb124e9f374a8d" || typeof x.sourceDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x.sourceDate) || typeof x.observedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(x.observedAt)) throw Error();
		const day = Date.parse(x.sourceDate + "T00:00:00Z"), observed = Date.parse(x.observedAt);
		if (!Number.isFinite(day) || !Number.isFinite(observed) || new Date(day).toISOString().slice(0, 10) !== x.sourceDate || new Date(observed).toISOString().replace(".000Z", "Z") !== x.observedAt || day > observed || observed > now + 3e5) throw Error();
		const usd = scaled(x.eurUsd), krw = scaled(x.eurKrw);
		scaled(x.krwPerUsd);
		if (x.krwPerUsd !== cross(krw, usd)) throw Error();
		return { ...x };
	} catch {
		throw Error("참고환율 형식 오류");
	}
}
function isOldFx(q, now = Date.now()) {
	return now - Date.parse(q.sourceDate + "T00:00:00Z") >= 6048e5;
}
function readFx(s, now = Date.now()) {
	try {
		const raw = s.getItem(FX_KEY);
		if (raw === null) return null;
		if (raw.length > 2048) throw Error();
		const x = JSON.parse(raw);
		if (!record$2(x) || !exact$1(x, ["version", "quote"]) || x.version !== 1) throw Error();
		return decodeFx(x.quote, now);
	} catch {
		throw Error("참고환율 저장값 오류");
	}
}
function writeFx(s, x, now = Date.now()) {
	const next = decodeFx(x, now), old = readFx(s, now);
	if (old && (next.sourceDate < old.sourceDate || next.observedAt < old.observedAt)) throw Error("이전 기준 자료는 덮어쓰지 않습니다");
	s.setItem(FX_KEY, JSON.stringify({
		version: 1,
		quote: next
	}));
	return next;
}
var FX_KEY, FX_SOURCE, fields;
function init_referenceFx() {
	return (init_referenceFx = __esmMin((() => {
		FX_KEY = "stockpin:ecb-reference:v1";
		FX_SOURCE = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml?845827e3bb04489375cb124e9f374a8d";
		fields = [
			"kind",
			"sourceUrl",
			"sourceDate",
			"observedAt",
			"eurUsd",
			"eurKrw",
			"krwPerUsd"
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceRates.ts
function readReferenceRates(s, now = Date.now()) {
	const raw = s.getItem(REFERENCE_RATES_KEY);
	if (raw === null) return null;
	try {
		if (raw.length > 16384) throw Error();
		const envelope = object$1(JSON.parse(raw));
		exact(envelope, ["version", "quote"]);
		if (envelope.version !== 1) throw Error();
		return decodeReferenceRates(envelope.quote, now);
	} catch {
		throw Error("참고환율 저장값 오류");
	}
}
function writeReferenceRates(s, x, now = Date.now()) {
	const next = decodeReferenceRates(x, now), old = readReferenceRates(s, now);
	if (old && (next.sourceDate < old.sourceDate || next.observedAt < old.observedAt)) throw Error("이전 기준 자료는 덮어쓰지 않습니다");
	s.setItem(REFERENCE_RATES_KEY, JSON.stringify({
		version: 1,
		quote: next
	}));
	return next;
}
function object$1(x) {
	if (!x || typeof x !== "object" || Array.isArray(x) || Object.getPrototypeOf(x) !== Object.prototype && Object.getPrototypeOf(x) !== null) throw Error();
	for (const d of Object.values(Object.getOwnPropertyDescriptors(x))) if (!("value" in d)) throw Error();
	return x;
}
function exact(x, keys) {
	if (Object.keys(x).length !== keys.length || keys.some((k) => !Object.hasOwn(x, k))) throw Error();
}
function decimal$3(x) {
	if (typeof x !== "string" || x.length > 24 || !/^\d+(?:\.\d{1,12})?$/.test(x)) throw Error();
	const [a, b = ""] = x.split("."), n = BigInt(a) * 10n ** 12n + BigInt(b.padEnd(12, "0"));
	if (n <= 0n || n > 10n ** 21n) throw Error();
	return n;
}
function roundedRatio(n, d) {
	const scaled = n * 10n ** 8n;
	let q = scaled / d;
	const r = scaled % d;
	if (r * 2n > d || r * 2n === d && q % 2n !== 0n) q++;
	return q * 10n ** 4n;
}
/** Public dated reference information only, never a portfolio valuation or trading FX. */
function decodeReferenceRates(input, now = Date.now()) {
	try {
		const x = object$1(input);
		exact(x, [
			"kind",
			"sourceUrl",
			"sourceDate",
			"observedAt",
			"rates",
			"pairs"
		]);
		if (x.kind !== "ecb_reference_rates_v1" || x.sourceUrl !== "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml?845827e3bb04489375cb124e9f374a8d" || typeof x.sourceDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(x.sourceDate) || typeof x.observedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(x.observedAt)) throw Error();
		const date = Date.parse(x.sourceDate + "T00:00:00Z"), observed = Date.parse(x.observedAt);
		if (!Number.isFinite(now) || !Number.isFinite(date) || !Number.isFinite(observed) || new Date(date).toISOString().slice(0, 10) !== x.sourceDate || new Date(observed).toISOString().replace(".000Z", "Z") !== x.observedAt || date > observed || observed > now + 3e5) throw Error();
		const rates = object$1(x.rates), keys = Object.keys(rates);
		if (keys.length > 64 || !Object.hasOwn(rates, "USD") || !Object.hasOwn(rates, "KRW")) throw Error();
		const parsed = /* @__PURE__ */ new Map();
		for (const k of keys) {
			if (!/^[A-Z]{3}$/.test(k)) throw Error();
			const rate = decimal$3(rates[k]);
			if (k === "EUR" && rate !== 10n ** 12n) throw Error();
			parsed.set(k, rate);
		}
		parsed.set("EUR", 10n ** 12n);
		if (!Array.isArray(x.pairs) || x.pairs.length !== REFERENCE_PAIRS.length) throw Error();
		const pairs = x.pairs.map((raw, i) => {
			const p = object$1(raw);
			exact(p, [
				"id",
				"base",
				"quote",
				"baseAmount",
				"value"
			]);
			const [id, base, quote, baseAmount] = REFERENCE_PAIRS[i];
			if (p.id !== id || p.base !== base || p.quote !== quote || p.baseAmount !== baseAmount) throw Error();
			const a = parsed.get(base), b = parsed.get(quote);
			if (a === void 0 || b === void 0) {
				if (p.value !== null) throw Error();
			} else if (decimal$3(p.value) !== roundedRatio(b * BigInt(baseAmount), a)) throw Error();
			return {
				id,
				base,
				quote,
				baseAmount,
				value: p.value
			};
		});
		return {
			kind: "ecb_reference_rates_v1",
			sourceUrl: FX_SOURCE,
			sourceDate: x.sourceDate,
			observedAt: x.observedAt,
			rates: { ...rates },
			pairs
		};
	} catch {
		throw Error("참고환율 형식 오류");
	}
}
var REFERENCE_RATES_KEY, REFERENCE_PAIRS;
function init_referenceRates() {
	return (init_referenceRates = __esmMin((() => {
		init_referenceFx();
		REFERENCE_RATES_KEY = "stockpin:ecb-reference-rates:v1";
		REFERENCE_PAIRS = [
			[
				"usdkrw",
				"USD",
				"KRW",
				"1"
			],
			[
				"jpykrw100",
				"JPY",
				"KRW",
				"100"
			],
			[
				"cnykrw",
				"CNY",
				"KRW",
				"1"
			],
			[
				"eurkrw",
				"EUR",
				"KRW",
				"1"
			],
			[
				"gbpkrw",
				"GBP",
				"KRW",
				"1"
			],
			[
				"eurusd",
				"EUR",
				"USD",
				"1"
			],
			[
				"usdjpy",
				"USD",
				"JPY",
				"1"
			]
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceHistory.ts
function dense$1(array) {
	const keys = Object.keys(array);
	return keys.length === array.length && keys.every((key, index) => key === String(index) && Object.hasOwn(Object.getOwnPropertyDescriptor(array, key), "value"));
}
function record$1(value, keys) {
	if (!value || typeof value !== "object" || Array.isArray(value) || Object.getPrototypeOf(value) !== Object.prototype && Object.getPrototypeOf(value) !== null) throw Error();
	const descriptors = Object.getOwnPropertyDescriptors(value);
	if (Object.keys(descriptors).length !== keys.length || keys.some((k) => !Object.hasOwn(descriptors, k)) || Object.values(descriptors).some((d) => !("value" in d))) throw Error();
	return value;
}
function decodeReferenceHistory(input, now) {
	try {
		const x = record$1(input, [
			"kind",
			"sourceUrl",
			"observedAt",
			"observations"
		]);
		if (x.kind !== "ecb_reference_history_v1" || x.sourceUrl !== "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml?ec6928c4c79db931408b94ef3ca7b402" || !Array.isArray(x.observations) || x.observations.length === 0 || x.observations.length > 100) throw Error();
		if (!dense$1(x.observations)) throw Error();
		let last = "";
		const observations = x.observations.map((raw) => {
			const row = record$1(raw, [
				"sourceDate",
				"rates",
				"pairs"
			]);
			if (!Array.isArray(row.pairs) || !dense$1(row.pairs)) throw Error();
			const q = decodeReferenceRates({
				...row,
				kind: "ecb_reference_rates_v1",
				sourceUrl: FX_SOURCE,
				observedAt: x.observedAt
			}, now);
			if (q.sourceDate <= last) throw Error();
			last = q.sourceDate;
			return {
				sourceDate: q.sourceDate,
				rates: q.rates,
				pairs: q.pairs
			};
		});
		const result = {
			kind: "ecb_reference_history_v1",
			sourceUrl: REFERENCE_HISTORY_SOURCE,
			observedAt: x.observedAt,
			observations
		};
		if (new TextEncoder().encode(JSON.stringify(result)).length > 262144) throw Error();
		return result;
	} catch {
		throw Error("환율 과거 자료 확인 필요");
	}
}
function historyQuotes(history) {
	return history.observations.map((row) => ({
		...row,
		sourceUrl: history.sourceUrl,
		observedAt: history.observedAt
	}));
}
var REFERENCE_HISTORY_SOURCE, REFERENCE_HISTORY_KEY, MAX_REFERENCE_HISTORY_BYTES;
function init_referenceHistory() {
	return (init_referenceHistory = __esmMin((() => {
		init_referenceRates();
		init_referenceFx();
		REFERENCE_HISTORY_SOURCE = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml?ec6928c4c79db931408b94ef3ca7b402";
		REFERENCE_HISTORY_KEY = "stockpin:ecb-reference-history:v1";
		MAX_REFERENCE_HISTORY_BYTES = 262144;
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceYearHistory.ts
function record(input, keys) {
	if (!input || typeof input !== "object" || Array.isArray(input) || ![Object.prototype, null].includes(Object.getPrototypeOf(input))) throw Error();
	const names = Reflect.ownKeys(input);
	if (names.some((k) => typeof k !== "string") || keys && (names.length !== keys.length || keys.some((k) => !Object.hasOwn(input, k)))) throw Error();
	const copy = Object.create(null);
	for (const k of names) {
		const d = Object.getOwnPropertyDescriptor(input, k);
		if (!("value" in d) || !d.enumerable) throw Error();
		copy[k] = d.value;
	}
	return copy;
}
function dense(input, max) {
	if (!Array.isArray(input) || input.length > max || Reflect.ownKeys(input).length !== input.length + 1) throw Error();
	const copy = [];
	for (let i = 0; i < input.length; i++) {
		const d = Object.getOwnPropertyDescriptor(input, String(i));
		if (!d || !("value" in d) || !d.enumerable) throw Error();
		copy.push(d.value);
	}
	return copy;
}
function date$1(input) {
	if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) throw Error();
	const n = Date.parse(input + "T00:00:00Z");
	if (!Number.isFinite(n) || new Date(n).toISOString().slice(0, 10) !== input) throw Error();
	return n;
}
function decodeReferenceYearHistory(input, now = Date.now()) {
	try {
		const x = record(input, [
			"kind",
			"sourceUrl",
			"observedAt",
			"requestedStart",
			"requestedEnd",
			"observations"
		]);
		if (x.kind !== "ecb_reference_history_year_v1" || x.sourceUrl !== "https://data-api.ecb.europa.eu/service/data/EXR/D.CNY+GBP+JPY+KRW+USD.EUR.SP00.A" || typeof x.observedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(x.observedAt)) throw Error();
		const observed = Date.parse(x.observedAt), start = date$1(x.requestedStart), end = date$1(x.requestedEnd);
		if (!Number.isFinite(now) || !Number.isFinite(observed) || new Date(observed).toISOString().replace(".000Z", "Z") !== x.observedAt || observed > now || start > end || (end - start) / 864e5 >= 400 || end > observed) throw Error();
		let last = "";
		const observations = dense(x.observations, 400).map((raw) => {
			const row = record(raw, [
				"sourceDate",
				"rates",
				"pairs"
			]);
			const day = date$1(row.sourceDate);
			if (day < start || day > end || row.sourceDate <= last) throw Error();
			last = row.sourceDate;
			const rates = record(row.rates);
			if (Object.keys(rates).some((k) => ![
				"CNY",
				"GBP",
				"JPY",
				"KRW",
				"USD"
			].includes(k))) throw Error();
			const pairs = dense(row.pairs, 7).map((p) => record(p, [
				"id",
				"base",
				"quote",
				"baseAmount",
				"value"
			]));
			const q = decodeReferenceRates({
				...row,
				rates,
				pairs,
				kind: "ecb_reference_rates_v1",
				sourceUrl: FX_SOURCE,
				observedAt: x.observedAt
			}, now);
			return {
				sourceDate: q.sourceDate,
				rates: q.rates,
				pairs: q.pairs
			};
		});
		if (!observations.length) throw Error();
		return {
			kind: REFERENCE_YEAR_HISTORY_KIND,
			sourceUrl: REFERENCE_YEAR_HISTORY_SOURCE,
			observedAt: x.observedAt,
			requestedStart: x.requestedStart,
			requestedEnd: x.requestedEnd,
			observations
		};
	} catch {
		throw Error("연간 참고환율 형식 오류");
	}
}
function readReferenceYearHistory(storage, now = Date.now()) {
	const raw = storage.getItem(REFERENCE_YEAR_HISTORY_KEY);
	if (raw === null) return null;
	try {
		if (raw.length > 2097152 || new TextEncoder().encode(raw).length > 2097152) throw Error();
		const envelope = record(JSON.parse(raw), ["version", "history"]);
		if (envelope.version !== 1) throw Error();
		return decodeReferenceYearHistory(envelope.history, now);
	} catch {
		throw Error("연간 참고환율 저장값 오류");
	}
}
function writeReferenceYearHistory(storage, input, now = Date.now()) {
	const next = decodeReferenceYearHistory(input, now), old = readReferenceYearHistory(storage, now);
	if (old) {
		if (next.observedAt < old.observedAt || next.observations.at(-1).sourceDate < old.observations.at(-1).sourceDate) throw Error("이전 기준 자료는 덮어쓰지 않습니다");
		const previous = new Map(old.observations.map((row) => [row.sourceDate, row]));
		for (const row of next.observations) {
			const prior = previous.get(row.sourceDate);
			if (prior) {
				if (Object.keys(prior.rates).length !== Object.keys(row.rates).length || Object.keys(prior.rates).some((k) => prior.rates[k] !== row.rates[k]) || prior.pairs.some((p, i) => p.value !== row.pairs[i].value)) throw Error("중복 날짜 자료 변경은 덮어쓰지 않습니다");
			}
		}
	}
	const raw = JSON.stringify({
		version: 1,
		history: next
	});
	if (new TextEncoder().encode(raw).length > 2097152) throw Error("연간 참고환율 저장 한도");
	storage.setItem(REFERENCE_YEAR_HISTORY_KEY, raw);
	return next;
}
/** Span eligibility only: gaps are not interpolated or classified as holidays/missing publications.
* Includes the last actual publication on/before the clamped calendar-year boundary.
* Consumers must render separate segments across publicationGaps, never a fabricated daily series.
*/
function sourceAnchoredYearCoverage(input, now = Date.now()) {
	const rows = decodeReferenceYearHistory(input, now).observations;
	const latestDate = rows.at(-1).sourceDate, latest = new Date(date$1(latestDate));
	const boundary = new Date(date$1(latestDate));
	boundary.setUTCDate(1);
	boundary.setUTCFullYear(latest.getUTCFullYear() - 1);
	boundary.setUTCMonth(latest.getUTCMonth() + 1, 0);
	boundary.setUTCDate(Math.min(latest.getUTCDate(), boundary.getUTCDate()));
	const boundaryDate = boundary.toISOString().slice(0, 10);
	let anchor = -1;
	rows.forEach((row, i) => {
		if (row.sourceDate <= boundaryDate) anchor = i;
	});
	const selected = rows.slice(Math.max(0, anchor));
	const pairs = {};
	for (const [i, [id]] of REFERENCE_PAIRS.entries()) {
		const missingDates = selected.filter((row) => row.pairs[i].value === null).map((row) => row.sourceDate);
		pairs[id] = {
			eligible: anchor >= 0 && missingDates.length === 0,
			missingDates
		};
	}
	const publicationGaps = [];
	for (let i = 1; i < selected.length; i++) {
		const after = selected[i - 1].sourceDate, before = selected[i].sourceDate, unobservedCalendarDays = (date$1(before) - date$1(after)) / 864e5 - 1;
		if (unobservedCalendarDays > 0) publicationGaps.push({
			after,
			before,
			unobservedCalendarDays
		});
	}
	return {
		latestDate,
		boundaryDate,
		anchorDate: anchor < 0 ? null : rows[anchor].sourceDate,
		eligible: Object.values(pairs).every((p) => p.eligible),
		observationCount: selected.length,
		pairs,
		publicationGaps
	};
}
var REFERENCE_YEAR_HISTORY_KIND, REFERENCE_YEAR_HISTORY_SOURCE, REFERENCE_YEAR_HISTORY_KEY;
function init_referenceYearHistory() {
	return (init_referenceYearHistory = __esmMin((() => {
		init_referenceRates();
		init_referenceFx();
		REFERENCE_YEAR_HISTORY_KIND = "ecb_reference_history_year_v1";
		REFERENCE_YEAR_HISTORY_SOURCE = "https://data-api.ecb.europa.eu/service/data/EXR/D.CNY+GBP+JPY+KRW+USD.EUR.SP00.A";
		REFERENCE_YEAR_HISTORY_KEY = "stockpin:ecb-reference-history-year:v1";
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceRatePeriod.ts
/** UTC calendar months, clamped to the target month's final day (not 30/90-day aliases). */
function monthStart(end, months) {
	const d = new Date(end), target = new Date(end);
	target.setUTCDate(1);
	target.setUTCMonth(target.getUTCMonth() - months);
	const last = new Date(target);
	last.setUTCMonth(last.getUTCMonth() + 1);
	last.setUTCDate(0);
	target.setUTCDate(Math.min(d.getUTCDate(), last.getUTCDate()));
	return target.getTime();
}
/** Pure bounded projection. Existing decoders remain the only input admission contract.
* Both approved ECB endpoints use the same EUR reference; same-date rates/units must
* match before plotting. A newer validated year may stand alone in detail. No I/O.
*/
function projectReferenceRatePeriod(quote, input, pairId, period, now, yearInput) {
	const candidate = projectPeriodSource(quote, input, pairId, period, now, yearInput);
	if (period === "all" && yearInput != null && candidate.status !== "ready") {
		const fallback = projectPeriodSource(quote, input, pairId, period, now);
		if (fallback.status === "ready") return fallback;
	}
	return candidate;
}
function projectPeriodSource(quote, input, pairId, period, now, yearInput) {
	const useYear = yearInput != null && (period === "1y" || period === "all");
	const result = {
		source: useYear ? "year" : "90d",
		status: "empty",
		pair: null,
		start: null,
		end: null,
		availableStart: null,
		availableEnd: null,
		points: [],
		segments: [],
		minimum: null,
		maximum: null
	};
	if (period === "1y" && !useYear) return {
		...result,
		status: "unsupported"
	};
	if (![
		"7d",
		"1m",
		"3m",
		"1y",
		"all"
	].includes(period)) return {
		...result,
		status: "invalid"
	};
	if (!useYear && (input == null || quote === null)) return result;
	try {
		const history = useYear ? decodeReferenceYearHistory(yearInput, now) : decodeReferenceHistory(input, now);
		const latest = history.observations.at(-1);
		if (quote && quote.sourceUrl !== "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml?845827e3bb04489375cb124e9f374a8d" && quote.sourceUrl !== "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml?ec6928c4c79db931408b94ef3ca7b402") throw Error();
		let current = quote === null ? latest : quote.sourceUrl === "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml?845827e3bb04489375cb124e9f374a8d" ? decodeReferenceRates({
			...quote,
			kind: "ecb_reference_rates_v1"
		}, now) : decodeReferenceHistory({
			kind: "ecb_reference_history_v1",
			sourceUrl: quote.sourceUrl,
			observedAt: quote.observedAt,
			observations: [{
				sourceDate: quote.sourceDate,
				rates: quote.rates,
				pairs: quote.pairs
			}]
		}, now).observations[0];
		if (current.sourceDate > latest.sourceDate) return {
			...result,
			status: "history_behind"
		};
		if (useYear && current.sourceDate < latest.sourceDate) current = latest;
		const keys = Object.keys(latest.rates);
		if (current.sourceDate !== latest.sourceDate || !useYear && keys.length !== Object.keys(current.rates).length || keys.some((k) => current.rates[k] === void 0 || decimal$2(current.rates[k]) !== decimal$2(latest.rates[k])) || current.pairs.some((p, i) => p.value === null ? latest.pairs[i].value !== null : latest.pairs[i].value === null || decimal$2(p.value) !== decimal$2(latest.pairs[i].value))) return {
			...result,
			status: "mismatch"
		};
		const index = current.pairs.findIndex((p) => p.id === pairId);
		if (index < 0) throw Error();
		result.pair = current.pairs[index];
		result.availableStart = history.observations[0].sourceDate;
		result.availableEnd = latest.sourceDate;
		const end = day(latest.sourceDate);
		if (now - end >= 7 * DAY$1) return {
			...result,
			status: "stale"
		};
		const coverage = useYear && period === "1y" ? sourceAnchoredYearCoverage(history, now) : null;
		if (coverage && !coverage.pairs[pairId]?.eligible) return result;
		const start = coverage ? day(coverage.anchorDate) : period === "7d" ? end - 6 * DAY$1 : period === "1m" ? monthStart(end, 1) : period === "3m" ? monthStart(end, 3) : -Infinity;
		const rows = history.observations.filter((row) => day(row.sourceDate) >= start);
		const valid = rows.filter((row) => row.pairs[index].value !== null);
		if (!valid.length) return result;
		result.start = valid[0].sourceDate;
		result.end = valid.at(-1).sourceDate;
		const values = valid.map((row) => row.pairs[index].value);
		result.minimum = values.reduce((a, b) => decimal$2(a) < decimal$2(b) ? a : b);
		result.maximum = values.reduce((a, b) => decimal$2(a) > decimal$2(b) ? a : b);
		const min = decimal$2(result.minimum), max = decimal$2(result.maximum), first = day(result.start), last = day(result.end);
		let segment = [], previous = -Infinity;
		const flush = () => {
			if (segment.length > 1) result.segments.push(segment.join(" "));
			segment = [];
		};
		for (const row of rows) {
			const value = row.pairs[index].value, t = day(row.sourceDate);
			if (value === null) {
				flush();
				previous = -Infinity;
				continue;
			}
			if (t - previous !== DAY$1) flush();
			const x = 24 + (t - first) / Math.max(DAY$1, last - first) * 592;
			const y = max === min ? 140 : 248 - Number((decimal$2(value) - min) * 216000n / (max - min)) / 1e3;
			result.points.push({
				date: row.sourceDate,
				value,
				x,
				y
			});
			segment.push(`${x},${y}`);
			previous = t;
		}
		flush();
		result.status = "ready";
		return result;
	} catch {
		return {
			...result,
			status: "invalid",
			points: [],
			segments: [],
			start: null,
			end: null,
			minimum: null,
			maximum: null
		};
	}
}
var REFERENCE_RATE_PERIODS, DAY$1, SCALE$1, decimal$2, day;
function init_referenceRatePeriod() {
	return (init_referenceRatePeriod = __esmMin((() => {
		init_referenceHistory();
		init_referenceRates();
		init_referenceFx();
		init_referenceYearHistory();
		REFERENCE_RATE_PERIODS = [
			["7d", "7일"],
			["1m", "1개월"],
			["3m", "3개월"],
			["1y", "1년"],
			["all", "전체(제공 범위)"]
		];
		DAY$1 = 864e5;
		SCALE$1 = 10n ** 12n;
		decimal$2 = (value) => {
			const [a, b = ""] = value.split(".");
			return BigInt(a) * SCALE$1 + BigInt(b.padEnd(12, "0"));
		};
		day = (date) => Date.parse(date + "T00:00:00Z");
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceRateDisplay.ts
/** Display-only decimal rounding: nearest hundredth, ties to even (as in the ECB decoder).
* Never use this presentation string for storage or financial calculations.
*/
function displayReferenceRate(raw) {
	if (typeof raw !== "string" || !/^\d+(?:\.\d+)?$/.test(raw) || /\s/.test(raw)) throw new Error("Invalid reference-rate decimal");
	const [whole, fraction = ""] = raw.split(".");
	const scale = 10n ** BigInt(fraction.length);
	const scaled = (BigInt(whole) * scale + BigInt(fraction || "0")) * 100n;
	let cents = scaled / scale;
	const remainder = scaled % scale;
	if (remainder * 2n > scale || remainder * 2n === scale && cents % 2n !== 0n) cents++;
	if (cents === 0n && scaled > 0n) return "<0.01";
	const integer = (cents / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
	const decimal = (cents % 100n).toString().padStart(2, "0").replace(/0+$/, "");
	return integer + (decimal ? `.${decimal}` : "");
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/ReferenceRateDetails.tsx
/** Mounted only by an explicit row action; no transport or cache writes. */
function ReferenceRateDetails({ pairId, label, quote, history, now, onClose, yearHistory, yearActions }) {
	const dialog = (0, import_react$4.useRef)(null), closing = (0, import_react$4.useRef)(false), id = (0, import_react$4.useId)();
	const close = () => {
		if (closing.current) return;
		closing.current = true;
		if (dialog.current?.open) dialog.current.close();
		onClose();
	};
	const [period, setPeriod] = (0, import_react$4.useState)("7d");
	const drawingSource = (0, import_react$4.useMemo)(() => ({
		quote,
		history,
		yearHistory,
		pairId
	}), [
		quote,
		history,
		yearHistory,
		pairId
	]);
	const drawing = useSvgReferenceLines(drawingSource, period, 640, 280);
	const chart = projectReferenceRatePeriod(quote, history, pairId, period, now, yearHistory), pair = chart.pair;
	const yearEnabled = yearHistory != null || !!yearActions?.canFetch;
	const roundedMaximum = chart.maximum === null ? "" : displayReferenceRate(chart.maximum), roundedMinimum = chart.minimum === null ? "" : displayReferenceRate(chart.minimum);
	const axisCollision = chart.maximum !== null && chart.minimum !== null && chart.maximum !== chart.minimum && roundedMaximum === roundedMinimum;
	(0, import_react$4.useEffect)(() => {
		const node = dialog.current;
		if (node && !node.open) node.showModal();
		return () => {
			if (node?.open) node.close();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("dialog", {
		ref: dialog,
		className: "reference-rate-details",
		"aria-labelledby": id,
		onCancel: (event) => {
			event.preventDefault();
			close();
		},
		onClose: () => {
			if (!dialog.current?.open) close();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("h2", {
				id,
				children: [label, " 상세 추이"]
			}), /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(CloseButton, {
				type: "button",
				onClick: close,
				autoFocus: true,
				label: "환율 상세 닫기"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("div", {
				className: "reference-rate-periods",
				role: "group",
				"aria-label": "환율 추이 기간",
				children: REFERENCE_RATE_PERIODS.map(([value, text]) => /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("button", {
					type: "button",
					"aria-pressed": period === value,
					"aria-describedby": value === "1y" ? `${id}-limit` : void 0,
					disabled: value === "1y" && !yearEnabled,
					onClick: () => {
						if (value === "1y" && !yearEnabled) return;
						setPeriod(value);
						if (value === "1y" && yearHistory == null && yearActions?.canFetch && !yearActions.busy && !yearActions.blocked && !yearActions.error) yearActions.load();
					},
					children: text
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("p", {
				id: `${id}-limit`,
				className: "reference-detail-meta",
				children: [chart.source === "year" ? "연간 원천 · 실제 제공 범위" : period === "1y" ? "연간 자료 미조회" : "90일 원천만 제공", chart.availableStart && ` · ${chart.availableStart}–${chart.availableEnd}`]
			}),
			period === "1y" && yearActions?.busy && /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", {
				role: "status",
				children: "연간 추이 불러오는 중"
			}),
			period === "1y" && yearActions?.error && /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", {
				role: "alert",
				children: yearActions.error
			}),
			period === "1y" && yearActions?.blocked ? /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("button", {
				type: "button",
				disabled: yearActions.busy,
				onClick: yearActions.reload,
				children: "연간 저장값 다시 읽기"
			}) : period === "1y" && yearActions?.canFetch && (yearActions.error || [
				"history_behind",
				"stale",
				"empty",
				"unsupported"
			].includes(chart.status)) && /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("button", {
				type: "button",
				disabled: yearActions.busy,
				onClick: yearActions.load,
				children: "연간 추이 다시 불러오기"
			}),
			chart.status !== "ready" ? chart.status === "unsupported" && period === "1y" && yearActions?.canFetch ? null : /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", {
				role: "status",
				children: period === "1y" && chart.status === "unsupported" ? "선택한 기간의 자료가 없습니다." : messages[chart.status]
			}) : /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)(import_jsx_runtime$5.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("p", {
					className: "reference-detail-unit",
					children: [
						pair.baseAmount,
						" ",
						pair.base,
						"당 ",
						pair.quote,
						" · ECB 일별 참고율"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("p", {
					className: "reference-detail-meta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("time", {
							dateTime: chart.start,
							children: chart.start
						}),
						"–",
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("time", {
							dateTime: chart.end,
							children: chart.end
						}),
						" · UTC"
					]
				}),
				drawing.toolbar,
				/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("svg", {
					className: "reference-rate-detail-chart",
					viewBox: "0 0 640 280",
					role: "img",
					"aria-label": `${label} 상세 일별 추이`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("title", { children: `${pair.baseAmount} ${pair.base}당 ${pair.quote} · ${chart.start}–${chart.end} · 누락일 연결 없음` }),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("text", {
							x: "24",
							y: "18",
							children: [
								axisCollision ? chart.maximum : roundedMaximum,
								" ",
								pair.quote
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("text", {
							x: "24",
							y: "274",
							children: [
								axisCollision ? chart.minimum : roundedMinimum,
								" ",
								pair.quote
							]
						}),
						chart.segments.map((points, i) => /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("polyline", { points }, i)),
						chart.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("circle", {
							cx: point.x,
							cy: point.y,
							r: "2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("title", { children: `${point.date} · ${pair.baseAmount} ${pair.base} = ${point.value} ${pair.quote}` })
						}, point.date)),
						drawing.overlay
					]
				}),
				chart.points.length === 1 && /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", {
					role: "status",
					children: "관측 1개 · 추이 미확인"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", {
					className: "reference-detail-meta",
					children: "누락 날짜는 연결하지 않습니다."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(MarketNamedPanel, {
					className: "reference-detail-values",
					title: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(import_jsx_runtime$5.Fragment, { children: "날짜별 원문 값" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("ul", { children: chart.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("time", {
						dateTime: point.date,
						children: point.date
					}), /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("span", { children: [
						point.value,
						" ",
						pair.quote
					] })] }, point.date)) })
				})
			] })
		]
	});
}
var import_react$4, import_jsx_runtime$5, messages;
function init_ReferenceRateDetails() {
	return (init_ReferenceRateDetails = __esmMin((() => {
		init_useSvgReferenceLines();
		init_MarketNamedPanel();
		import_react$4 = require_react();
		init_IconButton();
		init_referenceRatePeriod();
		init_reference_rate_details();
		import_jsx_runtime$5 = require_jsx_runtime();
		messages = {
			empty: "선택한 기간의 자료가 없습니다.",
			invalid: "과거 자료 확인 필요",
			mismatch: "현재 값과 과거 자료가 일치하지 않습니다.",
			history_behind: "과거 자료의 기준일이 더 이전입니다. 추이를 다시 불러오세요.",
			stale: "오래된 자료 · 최신 추이 미확인",
			unsupported: "90일 원천만 제공",
			ready: ""
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/referenceRateHistory.ts
/** Separate optional history; the v1 quote/cache contract remains unchanged.
* Each observation must pass the existing source/ratio/unit/date validator.
* Calendar-day gaps are not bridged, even across non-publication days.
*/
function referenceRateTrends(quote, input, now) {
	const day = Date.parse(quote.sourceDate + "T00:00:00Z");
	let comparisonDate = "";
	let history = [];
	try {
		history = historyQuotes(decodeReferenceHistory(input, now));
		if (!history.some((p) => p.sourceDate === quote.sourceDate)) throw Error();
		const seen = /* @__PURE__ */ new Set();
		for (const point of history) {
			if (seen.has(point.sourceDate) || point.sourceDate > quote.sourceDate) throw Error();
			seen.add(point.sourceDate);
			if (point.sourceDate === quote.sourceDate && point.pairs.some((p, i) => p.value === null ? quote.pairs[i].value !== null : quote.pairs[i].value === null || decimal$1(p.value) !== decimal$1(quote.pairs[i].value))) throw Error();
		}
		history = history.filter((p) => p.sourceDate !== quote.sourceDate).concat(quote).sort((a, b) => a.sourceDate.localeCompare(b.sourceDate));
	} catch {
		history = [];
	}
	comparisonDate = history.filter((p) => p.sourceDate < quote.sourceDate).at(-1)?.sourceDate ?? "";
	return Object.fromEntries(quote.pairs.map((pair, index) => {
		const previous = history.find((p) => p.sourceDate === comparisonDate)?.pairs[index].value;
		const result = {
			direction: "unknown",
			change: null,
			percent: null,
			comparisonDate,
			segments: [],
			dates: []
		};
		if (pair.value !== null && previous != null) {
			const difference = decimal$1(pair.value) - decimal$1(previous), abs = difference < 0n ? -difference : difference;
			result.direction = difference > 0n ? "gain" : difference < 0n ? "loss" : "flat";
			const sign = difference > 0n ? "+" : difference < 0n ? "−" : "";
			result.change = sign + (abs === 0n ? "0" : displayReferenceRate(raw(abs)));
			const denominator = decimal$1(previous), numerator = abs * 10000n;
			let hundredths = numerator / denominator;
			const remainder = numerator % denominator;
			if (remainder * 2n > denominator || remainder * 2n === denominator && hundredths % 2n !== 0n) hundredths++;
			result.percent = sign + (abs > 0n && hundredths === 0n ? "<0.01" : `${hundredths / 100n}.${(hundredths % 100n).toString().padStart(2, "0")}`) + "%";
		}
		const points = history.filter((p) => Date.parse(p.sourceDate + "T00:00:00Z") >= day - 29 * DAY);
		const values = points.flatMap((p) => p.pairs[index].value === null ? [] : [decimal$1(p.pairs[index].value)]);
		if (values.length >= 2) {
			const min = values.reduce((a, b) => a < b ? a : b), max = values.reduce((a, b) => a > b ? a : b);
			const start = Date.parse(points[0].sourceDate + "T00:00:00Z");
			let segment = [], last = -Infinity;
			const flush = () => {
				if (segment.length >= 2) result.segments.push(segment.join(" "));
				segment = [];
			};
			for (const point of points) {
				const value = point.pairs[index].value, t = Date.parse(point.sourceDate + "T00:00:00Z");
				if (value === null) {
					flush();
					last = -Infinity;
					continue;
				}
				if (t - last !== DAY) flush();
				const x = 2 + (t - start) / Math.max(DAY, day - start) * 92;
				const y = max === min ? 16 : 28 - Number((decimal$1(value) - min) * 24000n / (max - min)) / 1e3;
				segment.push(`${x},${y}`);
				result.dates.push(point.sourceDate);
				last = t;
			}
			flush();
		}
		return [pair.id, result];
	}));
}
var DAY, SCALE, decimal$1, raw;
function init_referenceRateHistory() {
	return (init_referenceRateHistory = __esmMin((() => {
		init_referenceHistory();
		DAY = 864e5;
		SCALE = 10n ** 12n;
		decimal$1 = (value) => {
			const [a, b = ""] = value.split(".");
			return BigInt(a) * SCALE + BigInt(b.padEnd(12, "0"));
		};
		raw = (value) => `${value / SCALE}.${(value % SCALE).toString().padStart(12, "0")}`;
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/ReferenceRatesTable.tsx
function ReferenceRateRows({ rows, onOpen, interest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("dl", {
		className: "reference-rates",
		children: rows.map((p) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("div", {
			"data-reference-pair": p.id,
			"data-reference-averages": p.averages?.length ? "present" : void 0,
			children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
				className: "reference-rate-name",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("button", {
					type: "button",
					"aria-haspopup": "dialog",
					"aria-label": `${p.label} 상세 추이`,
					onClick: (event) => onOpen(p.id, event.currentTarget),
					children: [currencyFlags[p.id] && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
						className: "market-currency-flag",
						"aria-hidden": "true",
						children: currencyFlags[p.id]
					}), p.id === "jpykrw100" ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)(import_jsx_runtime$4.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
							className: "reference-rate-currency-name",
							children: "엔"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
							className: "reference-rate-basis",
							children: [
								"(",
								p.baseAmount ?? 100,
								"엔당)"
							]
						})
					] }) : p.label.endsWith("/원") ? p.label.slice(0, -2) : p.label]
				}), !!p.averages?.length && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(MarketAverageHelp, {
					label: p.label,
					windows: p.averages,
					kind: "rate",
					itemHelp: p.averageHelp
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
				className: "reference-rate-insights",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
						className: "reference-rate-trend",
						"data-direction": p.direction,
						children: p.segments.length ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("svg", {
							viewBox: "0 0 96 32",
							preserveAspectRatio: "xMinYMid meet",
							role: "img",
							"aria-label": `${p.label} 일별 추이`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("title", { children: p.trendTitle }),
								(p.averageLines ?? []).map((line) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("line", {
									className: "reference-rate-average-line",
									"data-average-period": line.period,
									x1: "0",
									x2: "96",
									y1: line.y,
									y2: line.y,
									strokeDasharray: "3 3"
								}, line.period)),
								p.segments.map((points, i) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("polyline", { points }, i))
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", { children: "추이 미확인" })
					}),
					"   ",
					!!p.averages?.length && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
						className: "reference-rate-row-averages",
						children: [...p.averages].sort((a, b) => a.period === b.period ? 0 : a.period === "3m" ? -1 : 1).map((w) => {
							const available = w.status === "observations" && w.display !== null, value = available ? w.display : "자료 부족";
							const period = w.period === "7d" ? "1주일" : "달력 3개월";
							const observed = w.observedStart && w.observedEnd ? `${w.observedStart}–${w.observedEnd}` : "없음";
							const title = `${p.label} · ${period} 참고율 평균 ${value} · ${w.unit} · 요청 ${w.start}–${w.end} · ${w.count}개 관측 · 실제 관측 ${observed}${available ? "" : " · 통화·기간 자료 부족"} · 관측값 기준 · 고시 일정 미확인`;
							return /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
								role: "group",
								tabIndex: 0,
								className: "reference-rate-average",
								"data-average-period": w.period,
								"data-average-status": available ? "observations" : "insufficient",
								"aria-description": title,
								"aria-label": title,
								children: [
									w.period === "7d" ? "1주일" : "3개월",
									" 평균 ",
									/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
										className: "reference-rate-average-value",
										children: value
									})
								]
							}, w.period);
						})
					})
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("dd", {
				className: interest ? "has-interest" : void 0,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
						className: "reference-rate-current",
						"data-direction": p.direction,
						children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
							className: "reference-rate-value",
							"aria-description": p.valueTitle,
							children: p.value
						}), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
							className: "reference-rate-unit",
							children: p.unit
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
						className: "reference-rate-change",
						"data-direction": p.direction,
						"aria-description": p.comparison ?? void 0,
						children: p.change
					}),
					p.comparison !== null && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
						className: "reference-rate-comparison sr-only",
						children: p.comparison
					}),
					interest && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("button", {
						type: "button",
						className: "reference-rate-interest",
						"aria-pressed": interest.ids.includes(p.id),
						"aria-label": `${p.label} 관심 ${interest.ids.includes(p.id) ? "해제" : "추가"}`,
						"aria-description": `${p.label} 관심 ${interest.ids.includes(p.id) ? "해제" : "추가"}`,
						onClick: () => interest.onToggle(p.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(AppIcon, {
							icon: Heart,
							size: 18
						})
					})
				]
			})]
		}, p.id))
	});
}
/** Passive public-data view. Rendering never fetches or accesses a financial account. */
function ReferenceRatesTable({ quote, now, error, history, yearHistory, yearActions }) {
	const interests = useReferenceInterests(REFERENCE_PAIRS.map(([id]) => id));
	const [detail, setDetail] = (0, import_react$3.useState)(null), opener = (0, import_react$3.useRef)(null);
	const closeDetails = () => {
		yearActions?.cancel();
		setDetail(null);
		opener.current?.focus();
	};
	let data = null, invalid = false;
	if (quote !== null) try {
		data = decodeReferenceRates(quote, now);
	} catch {
		invalid = true;
	}
	if (history != null) try {
		const latest = historyQuotes(decodeReferenceHistory(history, now)).at(-1);
		if (!data || latest.sourceDate > data.sourceDate) data = latest;
	} catch {}
	const trends = data ? referenceRateTrends(data, history, now) : {};
	const pairs = data?.pairs ?? REFERENCE_PAIRS.map(([id, base, quote, baseAmount]) => ({
		id,
		base,
		quote,
		baseAmount,
		value: null
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("section", {
		className: "market-indicators reference-rates-table",
		"aria-label": "ECB 참고환율",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("header", {
				className: "reference-rates-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("h2", { children: "환율" }), data ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("p", {
					className: "market-fx-caption",
					"aria-description": `출처 ${data.sourceUrl}\nEUR 기준 원천율로 계산 · 거래용 아님\n관측 ${data.observedAt}`,
					children: [
						"ECB · ",
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("time", {
							dateTime: data.sourceDate,
							children: data.sourceDate
						}),
						" 기준 · 일별 참고율",
						now - Date.parse(data.sourceDate + "T00:00:00Z") >= 6048e5 ? " · 오래된 자료" : ""
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", {
					className: "market-fx-caption",
					children: invalid ? "참고환율 확인 필요" : "참고환율 미조회"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("div", {
				className: "reference-rate-groups",
				children: [{
					name: "원화 기준",
					pairs: pairs.filter((p) => p.quote === "KRW")
				}, {
					name: "외화 간 환율",
					pairs: pairs.filter((p) => p.quote !== "KRW")
				}].map((group) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("div", {
					className: "reference-rate-group",
					role: "group",
					"aria-label": group.name,
					children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("h3", { children: group.name }), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(ReferenceRateRows, {
						interest: interests.interest,
						rows: group.pairs.map((p) => ({
							id: p.id,
							label: labels[p.id],
							value: p.value === null ? "—" : displayReferenceRate(p.value),
							valueTitle: p.value === null ? "미확인" : `${p.baseAmount} ${p.base} = ${p.value} ${p.quote}`,
							unit: units[p.quote],
							segments: trends[p.id]?.segments ?? [],
							trendTitle: trends[p.id]?.segments.length ? `${trends[p.id].dates[0]}–${data.sourceDate} · 최근 30일 관측 · 누락일 연결 없음` : "",
							direction: trends[p.id]?.direction ?? "unknown",
							change: trends[p.id]?.change != null ? `${trends[p.id].change} ${units[p.quote]} (${trends[p.id].percent})` : "등락 미확인",
							comparison: trends[p.id]?.change != null ? `${trends[p.id].comparisonDate} 발표 대비` : null
						})),
						onOpen: (id, button) => {
							opener.current = button;
							setDetail(id);
						}
					})]
				}, group.name))
			}),
			interests.message && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", {
				role: "status",
				children: interests.message
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", {
				role: "alert",
				children: error
			}),
			detail && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(ReferenceRateDetails, {
				pairId: detail,
				label: labels[detail],
				quote: data,
				history,
				now,
				yearHistory,
				yearActions,
				onClose: closeDetails
			})
		]
	});
}
var import_react$3, import_jsx_runtime$4, labels, units, currencyFlags;
function init_ReferenceRatesTable() {
	return (init_ReferenceRatesTable = __esmMin((() => {
		init_MarketDataHelp();
		init_reference_rates_table();
		init_heart();
		init_AppIcon();
		import_react$3 = require_react();
		init_useReferenceInterests();
		init_ReferenceRateDetails();
		init_referenceRates();
		init_referenceRateHistory();
		init_referenceHistory();
		import_jsx_runtime$4 = require_jsx_runtime();
		labels = {
			usdkrw: "달러/원",
			jpykrw100: "100엔/원",
			cnykrw: "위안/원",
			eurkrw: "유로/원",
			gbpkrw: "파운드/원",
			eurusd: "유로/달러",
			usdjpy: "달러/엔"
		};
		units = {
			KRW: "원",
			USD: "달러",
			JPY: "엔"
		};
		currencyFlags = {
			usdkrw: "🇺🇸",
			jpykrw100: "🇯🇵",
			cnykrw: "🇨🇳",
			eurkrw: "🇪🇺",
			gbpkrw: "🇬🇧",
			eurusd: "🇪🇺🇺🇸",
			usdjpy: "🇺🇸🇯🇵"
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/referenceHoverText.ts
/** Display existing same-date observations only. Never interpolate or recalculate a scenario. */
function referenceHoverText({ hover, points, label, digits, unit, comparisons }) {
	if (!hover || !Number.isFinite(hover.value)) return instruction;
	const current = points.find((point) => point.date === hover.date && point.value === hover.value);
	if (!current) return instruction;
	const format = (value) => `${value >= 0 ? referenceCurrentValue(value, digits) : new Intl.NumberFormat("ko-KR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(value)} ${unit}`;
	if (!comparisons?.length) return `${current.date} · ${format(current.value)}`;
	const rows = [`${label} ${format(current.value)}`, ...comparisons.map((comparison) => {
		const point = comparison.points.find((point) => point.date === current.date);
		return `${comparison.label} ${point && Number.isFinite(point.value) ? format(point.value) : "관측 없음"}`;
	})];
	return `${current.date} · ${rows.join(" · ")}`;
}
var instruction;
function init_referenceHoverText() {
	return (init_referenceHoverText = __esmMin((() => {
		instruction = "차트 위에서 날짜와 값 확인";
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/vendor/lightweight-charts-5.1.0/licenseTexts.ts
var tradingViewNotice, tradingViewLicense, fancyCanvasLicense;
function init_licenseTexts() {
	return (init_licenseTexts = __esmMin((() => {
		tradingViewNotice = "TradingView Lightweight Charts™\nCopyright (с) 2025 TradingView, Inc. https://www.tradingview.com/\n";
		tradingViewLicense = "                                 Apache License\n                           Version 2.0, January 2004\n                        http://www.apache.org/licenses/\n\n   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n\n   1. Definitions.\n\n      \"License\" shall mean the terms and conditions for use, reproduction,\n      and distribution as defined by Sections 1 through 9 of this document.\n\n      \"Licensor\" shall mean the copyright owner or entity authorized by\n      the copyright owner that is granting the License.\n\n      \"Legal Entity\" shall mean the union of the acting entity and all\n      other entities that control, are controlled by, or are under common\n      control with that entity. For the purposes of this definition,\n      \"control\" means (i) the power, direct or indirect, to cause the\n      direction or management of such entity, whether by contract or\n      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n      outstanding shares, or (iii) beneficial ownership of such entity.\n\n      \"You\" (or \"Your\") shall mean an individual or Legal Entity\n      exercising permissions granted by this License.\n\n      \"Source\" form shall mean the preferred form for making modifications,\n      including but not limited to software source code, documentation\n      source, and configuration files.\n\n      \"Object\" form shall mean any form resulting from mechanical\n      transformation or translation of a Source form, including but\n      not limited to compiled object code, generated documentation,\n      and conversions to other media types.\n\n      \"Work\" shall mean the work of authorship, whether in Source or\n      Object form, made available under the License, as indicated by a\n      copyright notice that is included in or attached to the work\n      (an example is provided in the Appendix below).\n\n      \"Derivative Works\" shall mean any work, whether in Source or Object\n      form, that is based on (or derived from) the Work and for which the\n      editorial revisions, annotations, elaborations, or other modifications\n      represent, as a whole, an original work of authorship. For the purposes\n      of this License, Derivative Works shall not include works that remain\n      separable from, or merely link (or bind by name) to the interfaces of,\n      the Work and Derivative Works thereof.\n\n      \"Contribution\" shall mean any work of authorship, including\n      the original version of the Work and any modifications or additions\n      to that Work or Derivative Works thereof, that is intentionally\n      submitted to Licensor for inclusion in the Work by the copyright owner\n      or by an individual or Legal Entity authorized to submit on behalf of\n      the copyright owner. For the purposes of this definition, \"submitted\"\n      means any form of electronic, verbal, or written communication sent\n      to the Licensor or its representatives, including but not limited to\n      communication on electronic mailing lists, source code control systems,\n      and issue tracking systems that are managed by, or on behalf of, the\n      Licensor for the purpose of discussing and improving the Work, but\n      excluding communication that is conspicuously marked or otherwise\n      designated in writing by the copyright owner as \"Not a Contribution.\"\n\n      \"Contributor\" shall mean Licensor and any individual or Legal Entity\n      on behalf of whom a Contribution has been received by Licensor and\n      subsequently incorporated within the Work.\n\n   2. Grant of Copyright License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      copyright license to reproduce, prepare Derivative Works of,\n      publicly display, publicly perform, sublicense, and distribute the\n      Work and such Derivative Works in Source or Object form.\n\n   3. Grant of Patent License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      (except as stated in this section) patent license to make, have made,\n      use, offer to sell, sell, import, and otherwise transfer the Work,\n      where such license applies only to those patent claims licensable\n      by such Contributor that are necessarily infringed by their\n      Contribution(s) alone or by combination of their Contribution(s)\n      with the Work to which such Contribution(s) was submitted. If You\n      institute patent litigation against any entity (including a\n      cross-claim or counterclaim in a lawsuit) alleging that the Work\n      or a Contribution incorporated within the Work constitutes direct\n      or contributory patent infringement, then any patent licenses\n      granted to You under this License for that Work shall terminate\n      as of the date such litigation is filed.\n\n   4. Redistribution. You may reproduce and distribute copies of the\n      Work or Derivative Works thereof in any medium, with or without\n      modifications, and in Source or Object form, provided that You\n      meet the following conditions:\n\n      (a) You must give any other recipients of the Work or\n          Derivative Works a copy of this License; and\n\n      (b) You must cause any modified files to carry prominent notices\n          stating that You changed the files; and\n\n      (c) You must retain, in the Source form of any Derivative Works\n          that You distribute, all copyright, patent, trademark, and\n          attribution notices from the Source form of the Work,\n          excluding those notices that do not pertain to any part of\n          the Derivative Works; and\n\n      (d) If the Work includes a \"NOTICE\" text file as part of its\n          distribution, then any Derivative Works that You distribute must\n          include a readable copy of the attribution notices contained\n          within such NOTICE file, excluding those notices that do not\n          pertain to any part of the Derivative Works, in at least one\n          of the following places: within a NOTICE text file distributed\n          as part of the Derivative Works; within the Source form or\n          documentation, if provided along with the Derivative Works; or,\n          within a display generated by the Derivative Works, if and\n          wherever such third-party notices normally appear. The contents\n          of the NOTICE file are for informational purposes only and\n          do not modify the License. You may add Your own attribution\n          notices within Derivative Works that You distribute, alongside\n          or as an addendum to the NOTICE text from the Work, provided\n          that such additional attribution notices cannot be construed\n          as modifying the License.\n\n      You may add Your own copyright statement to Your modifications and\n      may provide additional or different license terms and conditions\n      for use, reproduction, or distribution of Your modifications, or\n      for any such Derivative Works as a whole, provided Your use,\n      reproduction, and distribution of the Work otherwise complies with\n      the conditions stated in this License.\n\n   5. Submission of Contributions. Unless You explicitly state otherwise,\n      any Contribution intentionally submitted for inclusion in the Work\n      by You to the Licensor shall be under the terms and conditions of\n      this License, without any additional terms or conditions.\n      Notwithstanding the above, nothing herein shall supersede or modify\n      the terms of any separate license agreement you may have executed\n      with Licensor regarding such Contributions.\n\n   6. Trademarks. This License does not grant permission to use the trade\n      names, trademarks, service marks, or product names of the Licensor,\n      except as required for reasonable and customary use in describing the\n      origin of the Work and reproducing the content of the NOTICE file.\n\n   7. Disclaimer of Warranty. Unless required by applicable law or\n      agreed to in writing, Licensor provides the Work (and each\n      Contributor provides its Contributions) on an \"AS IS\" BASIS,\n      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n      implied, including, without limitation, any warranties or conditions\n      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n      PARTICULAR PURPOSE. You are solely responsible for determining the\n      appropriateness of using or redistributing the Work and assume any\n      risks associated with Your exercise of permissions under this License.\n\n   8. Limitation of Liability. In no event and under no legal theory,\n      whether in tort (including negligence), contract, or otherwise,\n      unless required by applicable law (such as deliberate and grossly\n      negligent acts) or agreed to in writing, shall any Contributor be\n      liable to You for damages, including any direct, indirect, special,\n      incidental, or consequential damages of any character arising as a\n      result of this License or out of the use or inability to use the\n      Work (including but not limited to damages for loss of goodwill,\n      work stoppage, computer failure or malfunction, or any and all\n      other commercial damages or losses), even if such Contributor\n      has been advised of the possibility of such damages.\n\n   9. Accepting Warranty or Additional Liability. While redistributing\n      the Work or Derivative Works thereof, You may choose to offer,\n      and charge a fee for, acceptance of support, warranty, indemnity,\n      or other liability obligations and/or rights consistent with this\n      License. However, in accepting such obligations, You may act only\n      on Your own behalf and on Your sole responsibility, not on behalf\n      of any other Contributor, and only if You agree to indemnify,\n      defend, and hold each Contributor harmless for any liability\n      incurred by, or claims asserted against, such Contributor by reason\n      of your accepting any such warranty or additional liability.\n\n   END OF TERMS AND CONDITIONS\n\n   APPENDIX: How to apply the Apache License to your work.\n\n      To apply the Apache License to your work, attach the following\n      boilerplate notice, with the fields enclosed by brackets \"[]\"\n      replaced with your own identifying information. (Don't include\n      the brackets!)  The text should be enclosed in the appropriate\n      comment syntax for the file format. We also recommend that a\n      file or class name and description of purpose be included on the\n      same \"printed page\" as the copyright notice for easier\n      identification within third-party archives.\n\n   Copyright 2023 TradingView, Inc.\n\n   Licensed under the Apache License, Version 2.0 (the \"License\");\n   you may not use this file except in compliance with the License.\n   You may obtain a copy of the License at\n\n       http://www.apache.org/licenses/LICENSE-2.0\n\n   Unless required by applicable law or agreed to in writing, software\n   distributed under the License is distributed on an \"AS IS\" BASIS,\n   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   See the License for the specific language governing permissions and\n   limitations under the License.\n";
		fancyCanvasLicense = "Copyright (c) 2019 TradingView, Inc\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n";
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/PublicReferenceLineChart.tsx
function ChartSoftwareNotices() {
	return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(MarketNamedPanel, {
		className: "reference-chart-licenses",
		title: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(import_jsx_runtime$3.Fragment, { children: "차트 소프트웨어 고지" }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("a", {
				href: "https://www.tradingview.com/",
				target: "_blank",
				rel: "noreferrer",
				children: "TradingView Lightweight Charts™ 5.1.0"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("pre", {
				tabIndex: 0,
				children: tradingViewNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(MarketNamedPanel, {
				title: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(import_jsx_runtime$3.Fragment, { children: "Apache License 2.0" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("pre", {
					tabIndex: 0,
					children: tradingViewLicense
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(MarketNamedPanel, {
				title: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(import_jsx_runtime$3.Fragment, { children: "fancy-canvas · MIT License" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("pre", {
					tabIndex: 0,
					children: fancyCanvasLicense
				})
			})
		]
	});
}
/** Actual legacy canvas engine. Values and observed dates come only from the decoded release. */
function PublicReferenceLineChart({ points, dates, label, digits, kind = "fx", unit, allowDrawing = false, direction, comparisons, baselinePrice, bridgeMissing = false, calendarDates, keyboardNavigation = true, hoverFormatter }) {
	const [hover, setHover] = (0, import_react$2.useState)(null);
	const keyboardDescription = (0, import_react$2.useId)();
	const root = (0, import_react$2.useRef)(null), handle = (0, import_react$2.useRef)(null);
	const [dark, setDark] = (0, import_react$2.useState)(true), [status, setStatus] = (0, import_react$2.useState)("loading");
	const [annotation, setAnnotation] = (0, import_react$2.useState)({
		armed: false,
		count: 0,
		error: null
	});
	const drawingTrigger = (0, import_react$2.useRef)(null), drawingPosition = (0, import_react$2.useRef)(null), drawingAdd = (0, import_react$2.useRef)(null), drawingUndo = (0, import_react$2.useRef)(null), drawingClear = (0, import_react$2.useRef)(null), drawingFallback = (0, import_react$2.useRef)(null);
	const pendingDrawingFocus = (0, import_react$2.useRef)(false);
	const focusDrawingControl = (count, error = false) => {
		const target = error ? drawingFallback.current : count >= 20 ? drawingUndo.current : drawingTrigger.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	const [drawingHeight, setDrawingHeight] = (0, import_react$2.useState)(50), [drawingNotice, setDrawingNotice] = (0, import_react$2.useState)(null);
	(0, import_react$2.useEffect)(() => {
		if (annotation.armed) drawingPosition.current?.focus({ preventScroll: true });
	}, [annotation.armed]);
	(0, import_react$2.useEffect)(() => {
		if (!pendingDrawingFocus.current) return;
		pendingDrawingFocus.current = false;
		focusDrawingControl(annotation.count, !!annotation.error);
	}, [annotation]);
	(0, import_react$2.useEffect)(() => {
		const read = () => setDark(getComputedStyle(root.current).colorScheme !== "light");
		read();
		const observer = new MutationObserver(read);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: [
				"data-theme",
				"class",
				"style"
			]
		});
		return () => observer.disconnect();
	}, []);
	(0, import_react$2.useEffect)(() => {
		if (!root.current) return;
		let alive = true;
		setStatus("loading");
		setAnnotation({
			armed: false,
			count: 0,
			error: null
		});
		setDrawingHeight(50);
		setDrawingNotice(null);
		setHover(null);
		const chart = createReferenceLineChart(root.current, points, dates, {
			dark,
			digits,
			baselinePrice,
			bridgeMissing,
			calendarDates,
			allowZero: kind === "asset",
			comparisons,
			onHover: (p) => {
				if (alive) setHover(p);
			},
			...direction ? { direction } : {},
			drawingEnabled: allowDrawing,
			onAnnotationsChange: (state) => {
				if (alive) {
					const active = document.activeElement, control = active && (active === drawingPosition.current || active === drawingAdd.current) ? "height" : active && active === drawingUndo.current ? "undo" : active && active === drawingClear.current ? "clear" : null;
					if (referenceDrawingNeedsFocusReturn(control, state)) pendingDrawingFocus.current = true;
					setAnnotation(state);
				}
			}
		});
		handle.current = chart;
		chart.ready.then((ready) => {
			if (alive) setStatus(ready ? "ready" : "unavailable");
		}).catch(() => {
			if (alive) setStatus("unavailable");
		});
		return () => {
			alive = false;
			pendingDrawingFocus.current = false;
			chart.destroy();
			handle.current = null;
		};
	}, [
		points,
		dates,
		dark,
		digits,
		direction,
		allowDrawing,
		comparisons,
		kind,
		baselinePrice,
		bridgeMissing,
		calendarDates
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
		className: "reference-line-wrap",
		"data-reference-line-engine": "5.1.0",
		"data-chart-state": status,
		onKeyDown: (event) => {
			if (annotation.armed && event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
				event.preventDefault();
				event.stopPropagation();
				pendingDrawingFocus.current = true;
				handle.current?.setDrawing(false);
				setDrawingNotice(null);
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("div", {
				ref: root,
				className: "reference-line-canvas",
				role: "img",
				tabIndex: keyboardNavigation && status !== "unavailable" ? 0 : void 0,
				"aria-describedby": keyboardNavigation ? keyboardDescription : void 0,
				onKeyDown: (event) => {
					if (!keyboardNavigation || status !== "ready" || event.target !== event.currentTarget || annotation.armed || event.defaultPrevented || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
					const point = referenceKeyboardPoint(points, hover?.date ?? null, event.key);
					if (point) {
						event.preventDefault();
						setHover(point);
					}
				},
				"aria-hidden": status === "unavailable" || void 0,
				"aria-label": `${label} 일별 ${kind === "index" ? "지수" : kind === "yield" ? "국채 수익률(연 %)" : kind === "commodity" ? `원자재 가격(${unit ?? "단위 미확인"})` : kind === "asset" ? "자산평가액" : "참고환율"} 차트 · 확대·이동 가능 · 거래 캔들 아님${keyboardNavigation ? " · 좌우 화살표·Home·End로 관측일 탐색" : ""}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
				type: "button",
				ref: drawingFallback,
				className: "reference-line-reset",
				disabled: status !== "ready",
				"aria-label": "차트 범위 초기화",
				"aria-description": status === "ready" ? "차트 범위 초기화" : status === "loading" ? "차트 준비 중" : "차트 표시를 사용할 수 없어 초기화할 수 없습니다",
				onClick: () => {
					if (status === "ready") handle.current?.fit();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(RotateCcw, {
					size: 14,
					"aria-hidden": "true"
				})
			}),
			allowDrawing && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
				className: "reference-chart-drawing",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
						role: "group",
						"aria-label": "임시 수평 기준선",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
								type: "button",
								ref: drawingTrigger,
								disabled: status !== "ready" || !!annotation.error || !annotation.armed && annotation.count >= 20,
								"aria-pressed": annotation.armed,
								onClick: () => {
									setDrawingHeight(50);
									setDrawingNotice(null);
									handle.current?.setDrawing(!annotation.armed);
								},
								children: "수평선 그리기"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
								type: "button",
								ref: drawingUndo,
								disabled: status !== "ready" || !!annotation.error || annotation.count === 0,
								onClick: () => handle.current?.undoDrawing(),
								children: "마지막 선 취소"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
								type: "button",
								ref: drawingClear,
								disabled: status !== "ready" || !!annotation.error || annotation.count === 0,
								onClick: () => handle.current?.clearDrawings(),
								children: "선 모두 지우기"
							})
						]
					}),
					annotation.armed && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
						className: "reference-chart-keyboard-drawing",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("label", { children: [
							"기준선 높이",
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("input", {
								ref: drawingPosition,
								type: "range",
								min: 0,
								max: 100,
								step: 1,
								value: drawingHeight,
								"aria-valuetext": `차트 아래에서 ${drawingHeight}% 높이 · 시세 값 아님`,
								onChange: (event) => {
									const value = event.currentTarget.valueAsNumber;
									if (Number.isFinite(value) && value >= 0 && value <= 100) {
										setDrawingHeight(value);
										setDrawingNotice(null);
									}
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("span", { children: [
								"아래에서 ",
								drawingHeight,
								"% · 시세 값 아님"
							] })
						] }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
							type: "button",
							ref: drawingAdd,
							disabled: status !== "ready" || !!annotation.error,
							onClick: () => {
								if (status !== "ready" || !annotation.armed) return;
								if (handle.current?.addDrawingAtRatio((100 - drawingHeight) / 100)) {
									setDrawingNotice(null);
									pendingDrawingFocus.current = true;
								} else setDrawingNotice("이 높이의 값을 읽지 못했습니다. 높이를 바꾸거나 그리기를 취소하세요.");
							},
							children: "이 높이에 선 추가"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
						role: annotation.error ? "alert" : "status",
						children: annotation.error ?? drawingNotice ?? (annotation.armed ? "차트를 누르거나 높이를 화살표로 조절한 뒤 선 추가 버튼을 누르세요. Escape로 취소합니다." : `내 기준선 ${annotation.count}/20개 · 수평선 버튼을 누른 뒤 차트에서 높이를 선택합니다.`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "내 기준선은 관측값이 아니며 저장되지 않습니다. 상세 닫기·기간·테마·자료 변경 시 사라집니다." })
				]
			}),
			status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
				className: "reference-line-status",
				role: "status",
				children: "차트 준비 중"
			}),
			status === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
				className: "reference-line-status",
				role: "alert",
				children: "차트를 표시하지 못했습니다. 날짜별 값은 아래에서 확인할 수 있습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("output", {
				className: "reference-line-hover",
				id: keyboardNavigation ? keyboardDescription : void 0,
				"aria-live": keyboardNavigation ? "polite" : void 0,
				children: hoverFormatter ? hoverFormatter(hover) : referenceHoverText({
					hover,
					points,
					label,
					digits,
					unit: unit ?? (kind === "index" ? "pt" : ""),
					comparisons
				})
			})
		]
	});
}
var import_react$2, import_jsx_runtime$3;
function init_PublicReferenceLineChart() {
	return (init_PublicReferenceLineChart = __esmMin((() => {
		init_referenceHoverText();
		init_MarketNamedPanel();
		import_react$2 = require_react();
		init_rotate_ccw();
		init_referenceLineEngine();
		init_licenseTexts();
		init_reference_line_chart();
		import_jsx_runtime$3 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/market-metric-note.css
function init_market_metric_note() {
	return (init_market_metric_note = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-metric-note.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/MarketMetricNote.tsx
/** Show the actual received timestamp, never the render clock. */
function MarketMetricNote({ meaning, observedAt, source }) {
	let stamp = "—";
	if (observedAt) try {
		stamp = new Intl.DateTimeFormat("sv-SE", {
			timeZone: "Asia/Seoul",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23"
		}).format(new Date(observedAt)).replaceAll("-", ".");
	} catch {}
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("div", {
		className: "market-metric-note",
		children: [meaning && /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("p", {
			className: "market-metric-note-meaning",
			children: meaning
		}), /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("div", {
			className: "market-metric-note-meta",
			children: [
				stamp === "—" ? /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("span", {
					"aria-label": "확인 시각 없음",
					children: "—"
				}) : /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("time", {
					dateTime: observedAt,
					children: stamp
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("span", {
					"aria-hidden": "true",
					children: "·"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("a", {
					href: source,
					target: "_blank",
					rel: "noopener noreferrer",
					children: "출처"
				})
			]
		})]
	});
}
var import_jsx_runtime$2;
function init_MarketMetricNote() {
	return (init_MarketMetricNote = __esmMin((() => {
		init_market_metric_note();
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/components/portfolio/format.ts
function formatDecimal(value) {
	const negative = value.startsWith("-");
	const [whole, fraction] = (negative ? value.slice(1) : value).split(".");
	const grouped = new Intl.NumberFormat("ko-KR").format(BigInt(whole));
	return `${negative && !/^-?0(?:\.0+)?$/.test(value) ? "-" : ""}${grouped}${fraction ? `.${fraction}` : ""}`;
}
function formatMoney(money, signed = false, maxFractionDigits) {
	if (!money) return "—";
	if (maxFractionDigits !== void 0) {
		const sign = money.amount.startsWith("-") ? "-" : "";
		const [whole, fraction = ""] = money.amount.replace(/^-/, "").split(".");
		const digits = Math.max(0, Math.min(12, maxFractionDigits));
		const scale = 10n ** BigInt(digits);
		const n = BigInt(whole) * scale + BigInt(fraction.slice(0, digits).padEnd(digits, "0") || "0") + (Number(fraction[digits] ?? "0") >= 5 ? 1n : 0n);
		if (n === 0n && !/^-?0(?:\.0+)?$/.test(money.amount)) return formatMoney(money, signed);
		const tail = digits ? (n % scale).toString().padStart(digits, "0").replace(/0+$/, "") : "";
		money = {
			...money,
			amount: sign + (n / scale).toString() + (tail ? "." + tail : "")
		};
	}
	const zero = /^-?0(?:\.0+)?$/.test(money.amount);
	return `${money.amount.startsWith("-") && !zero ? "-" : signed && !zero ? "+" : ""}${money.currency === "USD" ? "$" : ""}${formatDecimal(money.amount.replace(/^-/, ""))}${money.currency === "KRW" ? "원" : ""}`;
}
function localTime(value) {
	return new Intl.DateTimeFormat("ko-KR", {
		timeZone: "Asia/Seoul",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false
	}).format(new Date(value));
}
function init_format() {
	return (init_format = __esmMin((() => {})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/market-unified-rows.css
function init_market_unified_rows() {
	return (init_market_unified_rows = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-unified-rows.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/webDemoCatalog.ts
/** Offline illustrative sequence, not a quote/yield/futures contract simulation.
* Deliberately uses a common example-unit scale, never values copied from photos.
* Existing supplied rows/series remain unchanged. Missing states remain missing. */
function webDemoCatalog(view) {
	const rows = [...view.market.indices, ...view.market.fx].map((row) => ({
		...row,
		label: row.id === "nasdaq" ? "나스닥 종합" : row.id === "usdkrw" ? "원/달러 환율" : row.label
	}));
	const series = { ...view.series };
	for (const [index, [id, label]] of additions.entries()) {
		const ready = view.market.status === "ready";
		const samples = ready ? Array.from({ length: 367 }, (_, i) => ({
			date: new Date(Date.UTC(2023, 2, 31 + i)).toISOString().slice(0, 10),
			value: String(100 + index * 10 + i % 9)
		})) : [];
		const plot = (points, width, height) => {
			const values = points.map((p) => Number(p.value)), minimum = values.length ? Math.min(...values) : null, maximum = values.length ? Math.max(...values) : null;
			const mapped = points.map((p, i) => ({
				...p,
				x: Number((i / (points.length - 1 || 1) * width).toFixed(3)),
				y: Number((height - (Number(p.value) - (minimum ?? 0)) / ((maximum ?? 0) - (minimum ?? 0) || 1) * height).toFixed(3))
			}));
			return {
				points: mapped,
				segments: mapped.length > 1 ? [mapped.map((p) => `${p.x},${p.y}`).join(" ")] : [],
				minimum: minimum === null ? null : String(minimum),
				maximum: maximum === null ? null : String(maximum)
			};
		};
		const value = samples.at(-1)?.value ?? null, previous = samples.at(-2)?.value;
		const delta = value !== null && previous !== void 0 ? Number(value) - Number(previous) : null;
		const row = {
			id,
			label,
			category: id.includes("-bond-") ? "bond" : commodities.some((item) => item[0] === id) ? "commodity" : "index",
			base: null,
			quote: null,
			baseAmount: null,
			unit: "가상 단위",
			status: view.market.status,
			value,
			displayValue: value ?? "—",
			sourceDate: ready ? "2024-03-31" : null,
			comparisonDate: ready ? "2024-03-30" : null,
			change: delta === null ? null : `${delta >= 0 ? "+" : ""}${delta}`,
			percent: delta === null ? null : `${delta >= 0 ? "+" : ""}${(delta / Number(previous) * 100).toFixed(2)}%`,
			direction: delta === null ? "unknown" : delta > 0 ? "gain" : delta < 0 ? "loss" : "flat",
			mini: plot(samples.slice(-30), 96, 32),
			provenance: view.market.provenance,
			meaning: "고정 가상 예시 단위 · 실제 공급 미연결 · 시세·수익률·연율 아님 · 계약 만기 미지정"
		};
		rows.push(row);
		series[id] = Object.fromEntries(periods.map((period) => {
			const cutoff = period === "7d" ? "2024-03-25" : period === "1m" ? "2024-02-29" : period === "3m" ? "2023-12-31" : "2023-03-31";
			const selected = samples.filter((p) => p.date >= cutoff);
			return [period, {
				...plot(selected, 640, 280),
				status: view.market.status,
				start: selected[0]?.date ?? null,
				end: selected.at(-1)?.date ?? null,
				availableStart: samples[0]?.date ?? null,
				availableEnd: samples.at(-1)?.date ?? null,
				provenance: view.market.provenance
			}];
		}));
	}
	const byId = new Map(rows.map((row) => [row.id, row]));
	const pick = (ids) => ids.map((id) => byId.get(id));
	return {
		series,
		rows,
		pick,
		bonds: pick(bonds.map((item) => item[0])),
		commodities: pick(commodities.map((item) => item[0]))
	};
}
function webDemoIndexGroups(view, region) {
	const kr = [
		"kospi",
		"kosdaq",
		"kospi200",
		"usdkrw"
	], us = [
		"nasdaq",
		"sp500",
		"dow",
		"sox",
		"nasdaq100-futures",
		"sp500-futures",
		"dollar-index"
	];
	return region === "us" ? [{
		name: "미국",
		rows: view.pick(["usdkrw", ...us])
	}] : region === "kr" ? [{
		name: "국내",
		rows: view.pick(kr)
	}] : [{
		name: "국내",
		rows: view.pick(kr)
	}, {
		name: "미국",
		rows: view.pick(us)
	}];
}
var indexAdditions, bonds, commodities, additions, periods;
function init_webDemoCatalog() {
	return (init_webDemoCatalog = __esmMin((() => {
		indexAdditions = [
			["kospi200", "코스피 200"],
			["sox", "필라델피아 반도체"],
			["nasdaq100-futures", "나스닥 100 선물"],
			["sp500-futures", "S&P 500 선물"],
			["dollar-index", "달러인덱스"]
		];
		bonds = ["kr", "us"].flatMap((region) => [
			1,
			3,
			5,
			10,
			30
		].map((year) => [`${region}-bond-${year}`, `${region === "kr" ? "국내" : "미국"} 채권 ${year}년`]));
		commodities = [
			["gold", "금"],
			["silver", "은"],
			["wti", "WTI"],
			["brent", "브렌트유"],
			["dubai", "두바이유 현물"],
			["natural-gas", "천연가스"],
			["copper", "구리"],
			["corn", "옥수수"],
			["soybean", "대두"],
			["wheat", "소맥"]
		];
		additions = [
			...indexAdditions,
			...bonds,
			...commodities
		];
		periods = [
			"7d",
			"1m",
			"3m",
			"1y",
			"all"
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/WebDemoMarketModel.tsx
function object(input) {
	if (!input || typeof input !== "object" || Array.isArray(input)) throw fail();
	return input;
}
function text(input) {
	if (typeof input !== "string" || input.length > 160 || /[\u0000-\u001f]/.test(input)) throw fail();
	return input;
}
function decimal(input) {
	if (typeof input !== "string" || !/^-?\d{1,18}(?:\.\d{1,12})?$/.test(input)) throw fail();
	return input;
}
function date(input) {
	const s = text(input);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) || new Date(s).toISOString().slice(0, 10) !== s || s > "2024-03-31") throw fail();
	return s;
}
function provenance(input) {
	const p = object(input);
	if (p.kind !== "synthetic" || p.source !== "stockpin-web-demo-v1" || p.fixedAsOf !== "2024-03-31" || p.live !== false || p.observedAt !== null || p.nextUpdateAt !== null || p.label !== "데모 · 고정 가상 자료") throw fail();
	return {
		kind: "synthetic",
		source: "stockpin-web-demo-v1",
		fixedAsOf: "2024-03-31",
		label: p.label,
		live: false,
		observedAt: null,
		nextUpdateAt: null
	};
}
function status(input) {
	if (![
		"ready",
		"empty",
		"error",
		"unqueried"
	].includes(String(input))) throw fail();
	return input;
}
function chart(input, small = false) {
	const c = object(input);
	if (!Array.isArray(c.points) || c.points.length > 500 || !Array.isArray(c.segments) || c.segments.length > 500) throw fail();
	let previous = "";
	return {
		points: c.points.map((raw) => {
			const p = object(raw), d = date(p.date);
			if (d <= previous) throw fail();
			previous = d;
			if (typeof p.x !== "number" || !Number.isFinite(p.x) || p.x < 0 || p.x > (small ? 96 : 640) || typeof p.y !== "number" || !Number.isFinite(p.y) || p.y < 0 || p.y > (small ? 32 : 280)) throw fail();
			return {
				date: d,
				value: decimal(p.value),
				x: p.x,
				y: p.y
			};
		}),
		segments: c.segments.map((s) => {
			if (typeof s !== "string" || s.length > 4e4 || !/^\d+(?:\.\d+)?,\d+(?:\.\d+)?(?: \d+(?:\.\d+)?,\d+(?:\.\d+)?)+$/.test(s)) throw fail();
			return s;
		}),
		minimum: c.minimum === null ? null : decimal(c.minimum),
		maximum: c.maximum === null ? null : decimal(c.maximum)
	};
}
function row(input, id, expected) {
	const r = object(input), spec = specs[id];
	if (r.id !== id || JSON.stringify([
		r.category,
		r.base,
		r.quote,
		r.baseAmount,
		r.unit
	]) !== JSON.stringify(spec) || status(r.status) !== expected) throw fail();
	if (id === "synthetic-stocks-fear-greed" && (r.label !== "주식 공포·탐욕 · 가상" || r.meaning !== "고정 가상 주식 심리 · 실제 주식 심리 아님 · 공급 미연결 · 매매 신호 아님")) throw fail();
	const comparisons = ["bitcoin-fear-greed", "synthetic-stocks-fear-greed"].includes(id) ? comparisonRows(r.comparisons, expected) : void 0;
	const value = r.value === null ? null : decimal(r.value), mini = chart(r.mini, true);
	if (expected === "ready" ? value === null || r.sourceDate !== "2024-03-31" || mini.points.at(-1)?.value !== value : value !== null || mini.points.length !== 0 || r.displayValue !== "—" || r.change !== null || r.percent !== null) throw fail();
	if (["bitcoin-fear-greed", "synthetic-stocks-fear-greed"].includes(id) && value !== null && (!/^\d+$/.test(value) || Number(value) > 100)) throw fail();
	if (![
		"gain",
		"loss",
		"flat",
		"unknown"
	].includes(String(r.direction))) throw fail();
	return {
		id,
		comparisons,
		label: text(r.label),
		category: spec[0],
		base: spec[1],
		quote: spec[2],
		baseAmount: spec[3],
		unit: spec[4],
		status: expected,
		value,
		displayValue: text(r.displayValue),
		sourceDate: r.sourceDate === null ? null : date(r.sourceDate),
		comparisonDate: r.comparisonDate === null ? null : date(r.comparisonDate),
		change: r.change === null ? null : text(r.change),
		percent: r.percent === null ? null : text(r.percent),
		direction: r.direction,
		mini,
		provenance: provenance(r.provenance),
		...r.meaning === void 0 ? {} : { meaning: text(r.meaning) }
	};
}
function comparisonRows(input, expected) {
	const specs = [
		[
			"yesterday",
			"어제",
			"2024-03-30"
		],
		[
			"lastWeek",
			"지난주",
			"2024-03-24"
		],
		[
			"lastMonth",
			"지난달",
			"2024-02-29"
		]
	];
	if (!Array.isArray(input) || input.length !== specs.length) throw fail();
	return specs.map(([key, label, date], i) => {
		const c = object(input[i]);
		if (c.key !== key || c.label !== label || c.date !== date) throw fail();
		const value = c.value === null ? null : decimal(c.value);
		if (expected === "ready" ? value === null || Number(value) < 0 || Number(value) > 100 : value !== null) throw fail();
		return {
			key,
			label,
			date,
			value
		};
	});
}
function decodeWebDemoMarket(input) {
	const m = object(input.market), s = status(m.status), p = provenance(m.provenance);
	for (const [market, raw] of Object.entries(input.snapshots ?? {})) {
		const snapshot = object(raw);
		if (![
			"kospi",
			"kosdaq",
			"sp500",
			"nasdaq"
		].includes(market) || snapshot.market !== market || snapshot.asOf !== "2024-03-31T00:00:00Z" || !["데모 · 가상 4종목 범위 (실제 지수 구성 아님)", "데모 · 고정 가상 종목 (실제 지수 구성 아님)"].includes(snapshot.sourceLabel) || snapshot.sourceUrl !== "https://example.invalid/stockpin-web-demo") throw fail();
	}
	function rows(raw, ids) {
		if (!Array.isArray(raw) || raw.length !== ids.length) throw fail();
		return ids.map((id, i) => row(raw[i], id, s));
	}
	const fx = rows(m.fx, [
		"usdkrw",
		"jpykrw100",
		"cnykrw",
		"eurkrw",
		"gbpkrw",
		"eurusd",
		"usdjpy"
	]), indices = rows(m.indices, [
		"kospi",
		"kosdaq",
		"sp500",
		"nasdaq",
		"dow"
	]), stocksSentiment = row(m.stocksSentiment, "synthetic-stocks-fear-greed", s), bitcoinSentiment = row(m.bitcoinSentiment, "bitcoin-fear-greed", s), vix = row(m.vix, "vix", s);
	const series = {};
	for (const r of [
		...fx,
		...indices,
		stocksSentiment,
		bitcoinSentiment,
		vix
	]) {
		const supplied = object(input.series[r.id]);
		const periods = {};
		for (const [period] of WEB_DEMO_PERIODS) {
			const raw = object(supplied[period]), c = chart(raw);
			if (status(raw.status) !== s) throw fail();
			const pair = raw.pair === null ? null : object(raw.pair);
			if (pair && (pair.id !== r.id || pair.value !== r.value || pair.base !== r.base || pair.quote !== r.quote || pair.baseAmount !== r.baseAmount)) throw fail();
			if (s === "ready" ? c.points.length === 0 || raw.end !== p.fixedAsOf || c.points.at(-1)?.value !== r.value : c.points.length !== 0 || c.segments.length !== 0) throw fail();
			periods[period] = {
				...c,
				status: s,
				provenance: provenance(raw.provenance),
				start: raw.start === null ? null : date(raw.start),
				end: raw.end === null ? null : date(raw.end),
				availableStart: raw.availableStart === null ? null : date(raw.availableStart),
				availableEnd: raw.availableEnd === null ? null : date(raw.availableEnd)
			};
		}
		if (s === "ready") {
			for (const comparison of r.comparisons ?? []) if (periods.all.points.find((point) => point.date === comparison.date)?.value !== comparison.value) throw fail();
		}
		series[r.id] = periods;
	}
	return {
		market: {
			status: s,
			provenance: p,
			fx,
			indices,
			stocksSentiment,
			bitcoinSentiment,
			vix
		},
		series
	};
}
var WEB_DEMO_PERIODS, WEB_DEMO_CAPTION, fail, specs;
function init_WebDemoMarketModel() {
	return (init_WebDemoMarketModel = __esmMin((() => {
		WEB_DEMO_PERIODS = [
			["7d", "7일"],
			["1m", "1개월"],
			["3m", "3개월"],
			["1y", "1년"],
			["all", "전체"]
		];
		WEB_DEMO_CAPTION = "데모 · 고정 가상 자료 · 2024-03-31 가상 기준일";
		fail = () => /* @__PURE__ */ new TypeError("가상 시장 자료 확인 필요");
		specs = {
			usdkrw: [
				"fx",
				"USD",
				"KRW",
				"1",
				"원"
			],
			jpykrw100: [
				"fx",
				"JPY",
				"KRW",
				"100",
				"원"
			],
			cnykrw: [
				"fx",
				"CNY",
				"KRW",
				"1",
				"원"
			],
			eurkrw: [
				"fx",
				"EUR",
				"KRW",
				"1",
				"원"
			],
			gbpkrw: [
				"fx",
				"GBP",
				"KRW",
				"1",
				"원"
			],
			eurusd: [
				"fx",
				"EUR",
				"USD",
				"1",
				"달러"
			],
			usdjpy: [
				"fx",
				"USD",
				"JPY",
				"1",
				"엔"
			],
			kospi: [
				"index",
				null,
				null,
				null,
				"포인트"
			],
			kosdaq: [
				"index",
				null,
				null,
				null,
				"포인트"
			],
			sp500: [
				"index",
				null,
				null,
				null,
				"포인트"
			],
			nasdaq: [
				"index",
				null,
				null,
				null,
				"포인트"
			],
			dow: [
				"index",
				null,
				null,
				null,
				"포인트"
			],
			"bitcoin-fear-greed": [
				"sentiment",
				null,
				null,
				null,
				"점 / 100"
			],
			"synthetic-stocks-fear-greed": [
				"stocksSentiment",
				null,
				null,
				null,
				"점 / 100"
			],
			vix: [
				"volatility",
				null,
				null,
				null,
				"포인트"
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/WebDemoMarketDetails.tsx
/** Only supplied presentation values; no source-bound decoder or request. */
function WebDemoMarketDetails({ row, series, onClose }) {
	const dialog = (0, import_react$1.useRef)(null), id = (0, import_react$1.useId)();
	const [period, setPeriod] = (0, import_react$1.useState)("7d");
	const chart = series[period];
	(0, import_react$1.useEffect)(() => {
		const node = dialog.current;
		if (node && !node.open) node.showModal();
		return () => {
			if (node?.open) node.close();
		};
	}, []);
	const close = () => {
		dialog.current?.close();
		onClose();
	};
	const displayUnit = row.unit === "포인트" ? "pt" : row.unit;
	const unit = row.category === "fx" ? `${row.baseAmount} ${row.base}당 ${row.quote}` : displayUnit;
	const maximum = chart.maximum === null ? "" : displayReferenceRate(chart.maximum), minimum = chart.minimum === null ? "" : displayReferenceRate(chart.minimum);
	const collision = chart.maximum !== chart.minimum && maximum === minimum;
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("dialog", {
		ref: dialog,
		className: "reference-rate-details web-demo-market-details",
		"aria-labelledby": id,
		onCancel: (event) => {
			event.preventDefault();
			close();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("h2", {
				id,
				children: [row.label, " 상세 추이"]
			}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(CloseButton, {
				type: "button",
				autoFocus: true,
				onClick: close,
				label: `${row.label} 상세 닫기`
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
				className: "reference-detail-meta",
				children: [
					WEB_DEMO_CAPTION,
					" · ",
					row.provenance.source
				]
			}),
			row.meaning && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				className: "reference-detail-meta",
				children: row.meaning
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(MarketNamedPanel, {
				className: "reference-detail-values",
				title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "차트 기준" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
					"목록의 작은 차트: ",
					row.mini.points[0]?.date ?? "미확인",
					"–",
					row.mini.points.at(-1)?.date ?? "미확인",
					" · ",
					row.mini.points.length,
					"개 일별 가상 표본. 실제 전일 종가가 아닌 고정 가상 자료로, 실시간 변동을 나타내지 않습니다."
				] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "아래 기간 선택은 상세 차트의 실제 제공 범위를 보여줍니다." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
				className: "reference-rate-periods",
				role: "group",
				"aria-label": `${row.label} 추이 기간`,
				children: WEB_DEMO_PERIODS.map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
					type: "button",
					"aria-pressed": period === value,
					onClick: () => setPeriod(value),
					children: label
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				className: "reference-detail-unit",
				children: unit
			}),
			chart.status !== "ready" ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				role: "status",
				children: chart.status === "error" ? "가상 자료 확인 실패" : chart.status === "unqueried" ? "가상 자료 미조회" : "선택한 기간의 가상 자료가 없습니다."
			}) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
					className: "reference-detail-meta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
							dateTime: chart.start,
							children: chart.start
						}),
						"–",
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
							dateTime: chart.end,
							children: chart.end
						}),
						" · UTC"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("svg", {
					className: "reference-rate-detail-chart",
					"data-direction": row.direction,
					viewBox: "0 0 640 280",
					role: "img",
					"aria-label": `${row.label} 일별 추이`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("title", { children: `${row.label} · ${unit} · ${chart.start}–${chart.end} · ${WEB_DEMO_CAPTION}` }),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("text", {
							x: "24",
							y: "18",
							children: [
								collision ? chart.maximum : maximum,
								" ",
								displayUnit
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("text", {
							x: "24",
							y: "274",
							children: [
								collision ? chart.minimum : minimum,
								" ",
								displayUnit
							]
						}),
						chart.segments.map((points, i) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("polyline", { points }, i)),
						chart.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("circle", {
							cx: point.x,
							cy: point.y,
							r: "2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("title", { children: `${point.date} · ${point.value} ${row.unit} · 가상` })
						}, point.date))
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
					className: "reference-detail-values",
					title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "날짜별 값" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("ul", { children: chart.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
						dateTime: point.date,
						children: point.date
					}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: [
						point.value,
						" ",
						displayUnit
					] })] }, point.date)) })
				})
			] })
		]
	});
}
var import_react$1, import_jsx_runtime$1;
function init_WebDemoMarketDetails() {
	return (init_WebDemoMarketDetails = __esmMin((() => {
		init_MarketNamedPanel();
		import_react$1 = require_react();
		init_IconButton();
		init_WebDemoMarketModel();
		init_reference_rate_details();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/fear-greed-details.css
function init_fear_greed_details() {
	return (init_fear_greed_details = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/fear-greed-details.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/WebDemoMarket.css
function init_WebDemoMarket() {
	return (init_WebDemoMarket = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/WebDemoMarket.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/WebDemoMarketPanels.tsx
/** Selection is local; unknown source/session state never becomes a live quote or close. */
function MarketRegionIndexGroups({ region, onRegionChange, interest, onlyInterest = false, quoteView, quoteNote, quoteMeta, trendView, onOpenIndex, indexBusy = false, snapshotPresentation = false, snapshotDetail }) {
	const groups = onlyInterest ? [{
		id: "all",
		name: "지수"
	}] : [{
		id: "kr",
		name: "국내"
	}, {
		id: "us",
		name: "미국"
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "web-demo-region-choices market-restoration-regions",
		role: "group",
		"aria-label": "지수 지역",
		children: [
			["all", "전체"],
			["kr", "국내"],
			["us", "미국"]
		].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-pressed": region === id,
			onClick: () => onRegionChange(id),
			children: label
		}, id))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "public-market-index-groups market-restoration-index-groups",
		"data-interest-only": onlyInterest ? "true" : void 0,
		children: groups.filter((group) => onlyInterest || region === "all" || group.id === region).map((group) => ({
			...group,
			rows: MARKET_INDEX_ITEMS.filter((item) => (onlyInterest || item.region === group.id) && (!onlyInterest || interest?.ids.includes(item.id)))
		})).filter((group) => group.rows.length).map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "group",
			"aria-label": onlyInterest ? "관심 지수" : `${group.name} 지수`,
			children: [!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: group.id === "kr" ? "🇰🇷" : "🇺🇸"
				}),
				" ",
				group.id === "kr" ? "한국" : group.name
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: snapshotPresentation ? "web-demo-index-rows web-demo-index-snapshots" : void 0,
				children: group.rows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-market-index": item.id,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
							className: "widget-metric-heading public-market-index-name",
							children: [snapshotPresentation && snapshotDetail?.available(item.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-index-name-entry": item.id,
								"aria-haspopup": "dialog",
								"aria-expanded": snapshotDetail.activeId === item.id,
								"aria-label": `${item.label} 상세 추이`,
								onClick: (event) => snapshotDetail.onOpen(item.id, event.currentTarget),
								children: item.label
							}) : onOpenIndex && item.region === "kr" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: indexBusy,
								"aria-label": `${item.label} 일별 추이`,
								onClick: (event) => onOpenIndex(item.id, event.currentTarget),
								children: item.label
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketDataHelp, {
								floating: true,
								compact: true,
								label: item.label,
								brief: INDEX_BRIEF[item.id],
								asOf: quoteMeta?.(item.id)?.asOf,
								receivedAt: quoteMeta?.(item.id)?.receivedAt,
								sourceUrl: quoteMeta?.(item.id)?.sourceUrl ?? item.source,
								children: quoteNote?.(item.id) ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketMetricNote, {
									meaning: item.meaning,
									source: item.source
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "web-demo-index-quote",
							children: quoteView?.(item.id) ?? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								"data-direction": "unknown",
								"aria-description": `${item.label} 현재값 미확인`,
								children: "—"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "web-demo-index-change",
								"data-direction": "unknown",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "market-session-dot",
									"data-market-session": "unknown",
									"aria-hidden": "true"
								}), "미연결"]
							})] })
						}),
						trendView?.(item.id),
						interest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "public-market-index-interest",
							"aria-label": `${item.label} 관심 ${interest.ids.includes(item.id) ? "해제" : "추가"}`,
							"aria-pressed": interest.ids.includes(item.id),
							onClick: () => interest.onToggle(item.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, {
								icon: Heart,
								size: 18
							})
						})
					]
				}, item.id))
			})]
		}, group.id))
	})] });
}
function presentation(row) {
	const compared = row.status === "ready" && row.value !== null && row.comparisonDate !== null && row.change !== null && row.percent !== null;
	return {
		id: row.id,
		label: row.label,
		value: row.displayValue,
		valueTitle: row.value === null ? "미확인" : row.category === "fx" ? `${row.baseAmount} ${row.base} = ${row.value} ${row.quote} · 가상` : `${row.value} ${row.unit} · 가상`,
		unit: row.unit,
		segments: row.mini.segments,
		trendTitle: `${WEB_DEMO_CAPTION} · 최근 30일 가상 표본`,
		direction: compared ? row.direction : "unknown",
		change: !compared ? "등락 미확인" : `${row.change} ${row.unit} (${row.percent})`,
		comparison: row.comparisonDate ? `${row.comparisonDate} 대비` : null
	};
}
/** Shared index mini SVG; callers retain source admission and click ownership. */
function IndexMiniTrend({ label, title, segments, points = [], smooth = false, meanLine, alignStart = false, meanLines }) {
	const curved = smooth ? smoothIndexChart(segments, points.length ? points : void 0) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 96 32",
		preserveAspectRatio: alignStart ? "xMinYMid meet" : void 0,
		role: "img",
		"aria-label": `${label} 일별 추이`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: title }),
			meanLines?.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				"data-index-average": line.period,
				"data-average-start": line.start,
				"data-average-end": line.end,
				"data-average-count": line.count,
				"data-average-value": line.value,
				"data-average-unit": line.unit,
				x1: line.x1,
				x2: line.x2,
				y1: line.y,
				y2: line.y,
				"aria-label": line.title,
				style: {
					stroke: line.period === "3m" ? "var(--bright, #e8e8e8)" : "var(--muted, #a7a7a7)",
					strokeOpacity: line.period === "3m" ? .9 : .45,
					strokeWidth: line.period === "3m" ? 1 : .75,
					strokeDasharray: "2 3",
					fill: "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: line.title })
			}, line.period)),
			meanLines === void 0 && meanLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				"data-index-average": "7d",
				x1: meanLine.x1,
				x2: meanLine.x2,
				y1: meanLine.y,
				y2: meanLine.y,
				style: {
					stroke: "var(--muted, #a7a7a7)",
					strokeOpacity: .45,
					strokeWidth: .75,
					strokeDasharray: "2 3",
					fill: "none"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: meanLine.title })
			}),
			curved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [curved.curves.map((curve, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "personal-index-history-curve",
				d: curve.d,
				"data-source-segment": curve.source
			}, i)), curved.bridges.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "personal-index-history-bridge",
				d,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "미제공 구간 · 양쪽 관측점 연결 · 가격 생성 없음" })
			}, `gap-${i}`))] }) : segments.map((segment, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: segment }, i)),
			points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: point.x,
				cy: point.y,
				r: "1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: `${point.date} · ${point.value} pt` })
			}, point.date))
		]
	});
}
/** Index hierarchy is deliberately separate from the left-trend/right-value FX rows. */
function WebDemoIndexRows({ rows, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: "web-demo-index-rows",
		children: rows.map((row) => {
			const known = row.status === "ready" && row.value !== null;
			const compared = known && row.change !== null && row.percent !== null && row.comparisonDate !== null;
			const direction = compared ? row.direction : "unknown";
			const provenance = `${row.provenance.label} · ${row.provenance.source} · 기준일 ${row.sourceDate ?? "미확인"}`;
			const valueTitle = `${provenance} · ${row.value ?? "미확인"} ${row.unit}`;
			const comparisonTitle = `${provenance} · ${row.comparisonDate ?? "미확인"} 대비 · ${compared ? `${row.change} ${row.unit} (${row.percent})` : "등락 미확인"}`;
			const trendTitle = `${provenance} · ${row.mini.points.map((point) => `${point.date}: ${point.value} ${row.unit}`).join(" · ")}`;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-index-id": row.id,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-haspopup": "dialog",
						"aria-label": `${row.label} 상세 추이`,
						"aria-description": `${row.label} · 상세 추이 · 차트 기간과 기준 확인`,
						onClick: (event) => onOpen(row.id, event.currentTarget),
						children: row.id === "nasdaq" ? "나스닥" : row.label
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "web-demo-index-quote",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							"data-direction": direction,
							"aria-description": valueTitle,
							children: known ? row.displayValue : "미확인"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "web-demo-index-change",
							"data-direction": direction,
							"aria-description": comparisonTitle,
							children: compared ? `${row.change} (${row.percent})` : "등락 미확인"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "web-demo-index-trend",
						"data-direction": direction,
						children: known && row.mini.segments.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexMiniTrend, {
							label: row.label,
							title: trendTitle,
							segments: row.mini.segments
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "추이 미확인" })
					})
				]
			}, row.id);
		})
	});
}
/** Passive web-only values: original provenance is never replaced by CNN. */
function WebDemoMarketGauge({ row, onOpen }) {
	const stocks = row.category === "stocksSentiment", vix = row.category === "volatility";
	const label = stocks ? "CNN 공포·탐욕" : vix ? "VIX" : "비트코인 심리";
	const provenance = `${row.provenance.label} · ${row.provenance.source} · 기준일 ${row.sourceDate ?? "미확인"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "web-demo-gauge",
		"data-metric": row.id,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "market-metric-heading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-haspopup": "dialog",
				"aria-label": `${label} 상세 추이`,
				"aria-description": "시계열 추이 보기",
				onClick: (event) => onOpen(row.id, event.currentTarget),
				children: label
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WidgetMetricHelp, {
				label,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: stocks ? "CNN 공포·탐욕은 주식시장 심리를 0–100으로 나타내는 지표 유형입니다. 이 화면은 고정 가상 주식 심리이며 CNN 공식 현재 수치가 아닙니다." : vix ? "VIX는 S&P 500 옵션 가격에 반영된 향후 30일 기대 변동성 지수입니다. 원시 값을 표시하며 심리 점수로 정규화하지 않습니다." : "비트코인 공포·탐욕은 암호화폐 시장 심리를 나타내는 0–100 점수입니다." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: vix ? "표시 척도 0–80. 80을 넘으면 바늘만 끝에 머물며 원래 값과 척도 초과 상태를 유지합니다. 색은 위치 구분용이며 공식 공포 분류나 매매 신호가 아닙니다." : "척도 0–100: 0은 공포, 100은 탐욕. 상태는 예시 구간(0–25 미만 극도 공포, 25–45 미만 공포, 45–55 중립, 55 초과–75 미만 탐욕, 75–100 극도 탐욕)이며 공급자의 공식 분류가 아닙니다." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: row.meaning }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [provenance, " · 실제 공급 미연결 · 매매 신호 아님"] }),
					row.comparisons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "web-demo-sentiment-comparisons",
						children: row.comparisons.map((comparison) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: comparison.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							"aria-description": comparison.value === null ? "미확인" : `${comparison.value}점`,
							children: [comparison.value === null ? "미확인" : `${displayReferenceRate(comparison.value)}점`, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								dateTime: comparison.date,
								children: comparison.date
							})]
						})] }, comparison.key))
					}),
					vix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: row.comparisonDate !== null && row.change !== null && row.percent !== null ? `${row.change} (${row.percent}) · ${row.comparisonDate ?? "미확인"} 대비` : "등락 미확인" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "제목을 누르면 기간별 추이와 날짜별 원문값을 볼 수 있습니다." })
				]
			})]
		}), vix ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolatilityDial, {
			value: row.value === null ? null : Number(row.value),
			label: `${label} · ${provenance}`
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentDial, {
			syntheticClassification: true,
			value: row.value === null ? null : Number(row.value),
			label: `${label} · ${provenance}${stocks ? " · CNN 공식 현재 수치 아님" : ""}`
		})]
	});
}
function WebDemoMarketPanels({ view, group, tab = "indices", filters, regionControls }) {
	const [detail, setDetail] = (0, import_react.useState)(null), opener = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setDetail(null);
	}, [group, tab]);
	const catalog = webDemoCatalog(view);
	const market = view.market, selected = [
		...catalog.rows,
		market.stocksSentiment,
		market.bitcoinSentiment,
		market.vix
	].find((row) => row.id === detail);
	const open = (id, button) => {
		opener.current = button;
		setDetail(id);
	};
	const close = () => {
		setDetail(null);
		if (opener.current?.isConnected) opener.current.focus();
	};
	const indexGroups = tab === "indices" ? webDemoIndexGroups(catalog, group) : tab === "bonds" ? [{
		name: "국내",
		rows: catalog.bonds.slice(0, 5)
	}, {
		name: "미국",
		rows: catalog.bonds.slice(5)
	}] : [{
		name: "원자재",
		rows: catalog.commodities
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		market.status !== "ready" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: market.status === "error" ? "alert" : "status",
			children: market.status === "error" ? "가상 자료 확인 실패" : market.status === "empty" ? "가상 자료 없음" : "가상 자료 미조회"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "web-demo-market-overview",
			"aria-label": "시장 심리 요약",
			children: [
				market.stocksSentiment,
				market.vix,
				market.bitcoinSentiment
			].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebDemoMarketGauge, {
				row,
				onOpen: open
			}, row.id))
		}),
		filters,
		group !== "fx" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "market-indicators reference-rates-table web-demo-market-indices",
			"aria-label": tab === "indices" ? "가상 시장 지수" : tab === "bonds" ? "가상 채권" : "가상 원자재",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reference-rates-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: tab === "indices" ? "지수" : tab === "bonds" ? "채권" : "원자재" }), tab === "indices" && regionControls]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reference-rate-groups",
				children: indexGroups.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reference-rate-group",
					role: "group",
					"aria-label": item.name,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebDemoIndexRows, {
						rows: item.rows,
						onOpen: open
					})]
				}, item.name))
			})]
		}),
		group === "fx" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "market-indicators reference-rates-table web-demo-market-fx",
			"aria-label": "가상 환율",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "reference-rates-heading",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "환율" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reference-rate-groups",
				children: [{
					name: "원화 기준",
					rows: market.fx.filter((row) => row.quote === "KRW")
				}, {
					name: "교차환율",
					rows: market.fx.filter((row) => row.quote !== "KRW")
				}].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reference-rate-group",
					role: "group",
					"aria-label": item.name,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceRateRows, {
						rows: item.rows.map(presentation),
						onOpen: open
					})]
				}, item.name))
			})]
		}),
		selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebDemoMarketDetails, {
			row: selected,
			series: catalog.series[selected.id],
			onClose: close
		}, selected.id)
	] });
}
var import_react, import_jsx_runtime, MARKET_INDEX_ITEMS, INDEX_BRIEF;
function init_WebDemoMarketPanels() {
	return (init_WebDemoMarketPanels = __esmMin((() => {
		init_MarketNamedPanel();
		init_MarketMetricNote();
		init_MarketDataHelp();
		init_market_unified_rows();
		init_smoothChartPath();
		import_react = require_react();
		init_heart();
		init_AppIcon();
		init_WidgetMetricHelp();
		init_webDemoCatalog();
		init_SentimentDial();
		init_ReferenceRatesTable();
		init_WebDemoMarketDetails();
		init_WebDemoMarketModel();
		init_fear_greed_details();
		init_WebDemoMarket();
		import_jsx_runtime = require_jsx_runtime();
		MARKET_INDEX_ITEMS = [
			{
				id: "kospi",
				region: "kr",
				label: "코스피",
				meaning: "유가증권시장 상장 주식의 전반적인 흐름을 나타냅니다.",
				source: "https://index.krx.co.kr/"
			},
			{
				id: "kosdaq",
				region: "kr",
				label: "코스닥",
				meaning: "코스닥시장 상장 주식의 전반적인 흐름을 나타냅니다.",
				source: "https://index.krx.co.kr/"
			},
			{
				id: "kospi200",
				region: "kr",
				label: "코스피 200",
				meaning: "유가증권시장의 대표 200종목으로 구성한 지수입니다.",
				source: "https://index.krx.co.kr/"
			},
			{
				id: "nasdaq",
				region: "us",
				label: "나스닥",
				meaning: "나스닥 상장 주식 전반의 흐름을 보여주는 종합지수입니다.",
				source: "https://www.nasdaq.com/market-activity/index/comp"
			},
			{
				id: "sp500",
				region: "us",
				label: "S&P 500",
				meaning: "미국 대형주 500개 기업의 주가 흐름을 나타냅니다.",
				source: "https://www.spglobal.com/spdji/en/indices/equity/sp-500/"
			},
			{
				id: "dowjones",
				region: "us",
				label: "다우존스",
				meaning: "미국 대표 30개 기업의 주가를 가격 가중으로 반영합니다.",
				source: "https://www.spglobal.com/spdji/en/indices/equity/dow-jones-industrial-average/"
			},
			{
				id: "sox",
				region: "us",
				label: "필라델피아 반도체",
				meaning: "미국에 상장한 반도체 관련 기업들의 주가 흐름을 나타냅니다.",
				source: "https://indexes.nasdaq.com/Index/Overview/SOX"
			}
		];
		INDEX_BRIEF = {
			kospi: "유가증권시장 전반의 주가 흐름입니다.",
			kosdaq: "코스닥시장 전반의 주가 흐름입니다.",
			kospi200: "유가증권시장 대표 200종목 지수입니다.",
			nasdaq: "나스닥 상장주식의 종합지수입니다.",
			sp500: "미국 대형주 500개 기업의 지수입니다.",
			dowjones: "미국 대표 30개 기업의 가격가중 지수입니다.",
			sox: "미국 상장 반도체 기업의 지수입니다."
		};
	})))();
}
//#endregion
export { readReferenceRates as A, signedReferenceChange as B, readReferenceYearHistory as C, decodeReferenceHistory as D, REFERENCE_HISTORY_KEY as E, writeFx as F, init_heart as H, createMarketInterestStore as I, init_market_interests as L, init_referenceFx as M, isOldFx as N, init_referenceHistory as O, readFx as P, init_referenceChangeDisplay as R, init_referenceYearHistory as S, MAX_REFERENCE_HISTORY_BYTES as T, Heart as V, init_PublicReferenceLineChart as _, init_WebDemoMarketPanels as a, init_ReferenceRatesTable as b, init_WebDemoMarketModel as c, init_format as d, localTime as f, PublicReferenceLineChart as g, ChartSoftwareNotices as h, WebDemoMarketPanels as i, writeReferenceRates as j, init_referenceRates as k, formatDecimal as l, init_MarketMetricNote as m, MARKET_INDEX_ITEMS as n, init_fear_greed_details as o, MarketMetricNote as p, MarketRegionIndexGroups as r, decodeWebDemoMarket as s, IndexMiniTrend as t, formatMoney as u, ReferenceRateRows as v, writeReferenceYearHistory as w, REFERENCE_YEAR_HISTORY_KEY as x, ReferenceRatesTable as y, referenceCurrentValue as z };
