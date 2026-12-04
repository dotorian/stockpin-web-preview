import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { A as Heart, O as createMarketInterestStore, c as MarketMetricNote, f as init_ReferenceRatesTable, i as init_WebDemoMarketPanels, j as init_heart, l as init_MarketMetricNote, n as MarketRegionIndexGroups, t as MARKET_INDEX_ITEMS, u as ReferenceRateRows } from "./WebDemoMarketPanels-BaeYkNbX.js";
import { c as init_AppIcon, i as AppIcon } from "./tooltip-layout-CNctNBCm.js";
import { n as init_refresh_cw, t as RefreshCw } from "./refresh-cw-5VCp9ckc.js";
import { n as init_InstrumentDetails, s as init_chart_surface, t as InstrumentDetails } from "./InstrumentDetails-DLXsQglh.js";
import { i as init_x, n as init_WidgetMetricHelp, r as X, t as WidgetMetricHelp } from "./WidgetMetricHelp-C6QCYnNb.js";
import { a as init_portfolio, r as compareDecimalStrings } from "./portfolio-DHKVPylI.js";
import { n as isObservationDate, r as isUTCReceivedAt } from "./publicObservationTime-3JHocHJK.js";
import { A as observations$1, B as curve_release_default, C as readChinaTreasury, D as init_reader$1, E as JAPAN_TREASURY_INTEREST_IDS, F as observations$2, I as TREASURY_CURVE_IDS, L as decodeTreasuryCurve, M as init_reader, N as readKoreaTreasury, O as readJapanTreasury, P as init_bok_ktb_capture, R as init_curve, S as init_chinabond_government, T as observations$3, V as init_curve_release, _ as opinet_dubai_capture_default, a as NPAY_COMMODITY_INTEREST_IDS, b as CHINA_TREASURY_DEFAULT_TENORS, c as DUBAI_SPOT_ID, d as init_opinet_dubai, f as readDubaiSpot, g as init_opinet_dubai_capture, h as wtiSnapshotComparison, i as release_default, j as KOREA_TREASURY_INTEREST_IDS, k as init_mof_jgb_capture, l as DUBAI_SPOT_SOURCE, m as readWtiSnapshot, n as readDisclosureReceipts, o as init_npay_commodities, p as init_wti_snapshot, r as init_release, s as readNpayCommodities, t as init_receiptReader, u as dubaiSpotComparison, v as init_personal_wti_observation, w as init_chinabond_government_capture, x as CHINA_TREASURY_INTEREST_IDS, y as personal_wti_observation_default, z as projectTreasuryCurve } from "./receiptReader-IKJRgIlq.js";
import { n as loadMetricHistory, t as init_metricHistoryRead } from "./metricHistoryRead-D8vQ2oaG.js";
import { a as MarketDataHelp, c as init_MarketNamedPanel, i as MarketAverageHelp, o as init_MarketDataHelp, r as init_IconButton, s as MarketNamedPanel, t as CloseButton } from "./IconButton-CTtJSRyu.js";
import { n as init_SingleChoice, t as SingleChoice } from "./SingleChoice-B3gLkVyi.js";
import { c as readRefreshMinutes, d as PublicReferenceLineChart, f as init_PublicReferenceLineChart, h as signedReferenceChange, i as formatMoney, m as referenceCurrentValue, n as init_market_page, r as formatDecimal, t as init_market_widgets, u as ChartSoftwareNotices } from "./market-widgets-BlUqSC0u.js";
import { a as VolatilityDial, i as SentimentDial, o as init_SentimentDial, s as init_reference_rate_details } from "./smoothChartPath-BjpAF0jp.js";
import { _ as projectPublicReference, a as init_adapter, c as init_BitcoinFearGreedEducation, g as init_contract, h as decodePublicReferenceRelease, i as bitcoinProps, o as updateBitcoinState, p as PUBLIC_REFERENCE_PAIRS, s as BitcoinFearGreedEducation, t as init_BitcoinPublicGauge$1 } from "./BitcoinPublicGauge-2XsX_cSE.js";
import { o as init_fearGreed, t as FEAR_LABELS } from "./fearGreed-KJb8eREa.js";
import { i as init_GaugeHistoryAverages, n as init_MetricHistoryDetail, r as GaugeHistoryAverages, t as MetricHistoryDetail } from "./MetricHistoryDetail-C_g6WnHo.js";
//#region ../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/search.mjs
var __iconData, Search;
function init_search() {
	return (init_search = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "search",
			size: 24,
			node: [["path", {
				d: "m21 21-4.34-4.34",
				key: "14j7rj"
			}], ["circle", {
				cx: "11",
				cy: "11",
				r: "8",
				key: "4ej97u"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		Search = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/yieldWindowAverage.ts
/** Already admitted same-series daily annual yields,not bond prices or returns.
* Same FX windows: latest6preceding days inclusive,or(calendar anniversary,end].
* Coverage remains unverified: no holiday calendar or absent observations inferred.
*/
function yieldWindowAverage(points, asOf, period) {
	if (!validDay$1(asOf) || !["7d", "3m"].includes(period)) throw new TypeError("국채 평균 기준일·기간 확인 필요");
	const end = /* @__PURE__ */ new Date(asOf + "T00:00:00Z"), month = end.getUTCMonth() - 3, last = new Date(Date.UTC(end.getUTCFullYear(), month + 1, 0)).getUTCDate();
	const cutoff = period === "7d" ? end.getTime() - 6 * day$2 : Date.UTC(end.getUTCFullYear(), month, Math.min(end.getUTCDate(), last)) + day$2;
	const start = new Date(cutoff).toISOString().slice(0, 10);
	const empty = {
		period,
		start,
		end: asOf,
		count: 0,
		observedStart: null,
		observedEnd: null,
		coverage: "unverified",
		status: "insufficient",
		display: null
	};
	if (!points.length || points.length > 2e4 || points.some((p) => !validDay$1(p.date) || p.date > asOf || p.value !== null && (typeof p.value !== "string" || p.value.length > 48 || !/^-?(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(p.value)))) return empty;
	const ordered = [...points].sort((a, b) => a.date.localeCompare(b.date));
	if (ordered.some((p, i) => i > 0 && p.date === ordered[i - 1].date)) return empty;
	const rows = ordered.filter((p) => p.date >= start && p.date <= asOf), present = rows.filter((p) => p.value !== null);
	const result = {
		...empty,
		count: present.length,
		observedStart: present[0]?.date ?? null,
		observedEnd: present.at(-1)?.date ?? null
	};
	if (ordered[0].date > start || ordered.at(-1).date !== asOf || present.length < 2 || present.length !== rows.length) return result;
	const digits = Math.max(...present.map((p) => p.value.split(".")[1]?.length ?? 0)), factor = 10n ** BigInt(digits);
	let sum = 0n;
	for (const { value } of present) {
		const negative = value.startsWith("-"), [whole, tail = ""] = (negative ? value.slice(1) : value).split(".");
		const integer = BigInt(whole + tail) * 10n ** BigInt(digits - tail.length);
		sum += negative ? -integer : integer;
	}
	const denominator = factor * BigInt(present.length), rounded = ((sum < 0n ? -sum : sum) * 1000n * 2n + denominator) / (2n * denominator);
	const display = rounded === 0n && sum !== 0n ? sum < 0n ? ">-0.001%" : "<0.001%" : `${sum < 0n && rounded !== 0n ? "-" : ""}${rounded / 1000n}.${(rounded % 1000n).toString().padStart(3, "0")}%`;
	return {
		...result,
		status: "observations",
		display,
		exactNumerator: sum.toString(),
		exactDenominator: denominator.toString()
	};
}
var day$2, validDay$1;
function init_yieldWindowAverage() {
	return (init_yieldWindowAverage = __esmMin((() => {
		day$2 = 864e5;
		validDay$1 = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s + "T00:00:00Z")) && (/* @__PURE__ */ new Date(s + "T00:00:00Z")).toISOString().slice(0, 10) === s;
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/treasury-history-detail.css
function init_treasury_history_detail() {
	return (init_treasury_history_detail = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-treasury/treasury-history-detail.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/TreasuryHistoryDetail.tsx
/** Admitted annual yields only. Never fetches, fills dates or stores chart/interest state. */
function treasuryDetailWindow(points, asOf, period) {
	const average = yieldWindowAverage(points, asOf, period);
	const rows = points.filter((point) => point.date >= average.start && point.date <= average.end);
	const chartPoints = rows.flatMap((point) => point.value === null ? [] : [{
		date: point.date,
		value: Number(point.value)
	}]);
	const canChart = chartPoints.length > 1 && chartPoints.every((point) => Number.isFinite(point.value) && point.value > 0);
	return {
		average,
		rows,
		dates: rows.map((point) => point.date),
		chartPoints,
		canChart
	};
}
function TreasuryHistoryDetail({ id, label, points, asOf, receivedAt, sourceUrl, sourceLabel = "미국 재무부 원문", description = "수익률(연 %) · 채권 가격이나 투자수익률이 아닙니다. 보관된 일별 자료이며 실시간이 아닙니다.", onClose }) {
	const [period, setPeriod] = (0, import_react$17.useState)("3m"), root = (0, import_react$17.useRef)(null);
	const window = (0, import_react$17.useMemo)(() => treasuryDetailWindow(points, asOf, period), [
		points,
		asOf,
		period
	]);
	(0, import_react$17.useEffect)(() => {
		root.current?.focus();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("section", {
		id,
		className: "treasury-history-detail",
		ref: root,
		tabIndex: -1,
		"aria-label": `${label} 상세 추이`,
		onKeyDown: (event) => {
			if (event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
				event.preventDefault();
				event.stopPropagation();
				onClose();
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("h3", { children: [label, " 상세 추이"] }), /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)(CloseButton, {
				type: "button",
				label: "국채 상세 닫기",
				onClick: onClose
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("p", { children: description }),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("div", {
				className: "treasury-history-periods",
				role: "group",
				"aria-label": "국채 표시 기간",
				children: ["3m", "7d"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("button", {
					type: "button",
					"aria-pressed": period === value,
					onClick: () => setPeriod(value),
					children: value === "3m" ? "3개월" : "1주일"
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("p", { children: [
				"요청 ",
				window.average.start,
				"–",
				window.average.end,
				" · 실제 관측 ",
				window.average.count,
				"개 · 평균 ",
				window.average.display === null ? "자료 부족" : window.average.display,
				" · 관측일 완전성 미확인"
			] }),
			window.canChart ? /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)(PublicReferenceLineChart, {
				points: window.chartPoints,
				dates: window.dates,
				label,
				digits: 2,
				allowDrawing: true,
				kind: "yield"
			}) : /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("p", {
				role: "status",
				children: window.chartPoints.some((p) => !Number.isFinite(p.value) || p.value <= 0) ? "이 차트에서 지원하지 않는 0 이하 또는 비유한 관측이 포함되어 있습니다. 아래 원문 값을 확인하세요." : window.chartPoints.length === 1 ? "관측 1개 · 일별 추이 자료가 없습니다. 아래 원문 값만 확인하세요." : "표시 기간의 수익률 자료가 부족합니다. 값을 만들지 않습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("p", { children: [
				"기준일 ",
				/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("time", {
					dateTime: asOf,
					children: asOf
				}),
				" · 수신 ",
				receivedAt ?? "미확인",
				". 수신시각은 수익률 산출시각이 아닙니다. 기간 선택은 보관자료만 바꾸며 새 자료를 조회하지 않습니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("table", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("caption", { children: "날짜별 원문 수익률(연 %) · 없는 날짜는 채우지 않음" }),
				/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("th", {
					scope: "col",
					children: "기준일"
				}), /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("th", {
					scope: "col",
					children: "수익률(연 %)"
				})] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("tbody", { children: window.rows.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$20.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("th", {
					scope: "row",
					children: point.date
				}), /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("td", { children: point.value ?? "미제공" })] }, point.date)) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$20.jsx)("a", {
				href: sourceUrl,
				target: "_blank",
				rel: "noreferrer",
				children: sourceLabel
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime$20.jsx)(ChartSoftwareNotices, {})
		]
	});
}
var import_react$17, import_jsx_runtime$20;
function init_TreasuryHistoryDetail() {
	return (init_TreasuryHistoryDetail = __esmMin((() => {
		import_react$17 = require_react();
		init_IconButton();
		init_PublicReferenceLineChart();
		init_yieldWindowAverage();
		init_treasury_history_detail();
		import_jsx_runtime$20 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/TreasuryAverages.tsx
function TreasuryAverages({ points, asOf, label, windows: provided, showHelp = true }) {
	const windows = provided ?? treasuryAverageWindows(points, asOf);
	return /* @__PURE__ */ (0, import_jsx_runtime$19.jsxs)("dd", {
		className: "treasury-row-averages",
		"aria-label": `${label} 관측 수익률 평균`,
		children: [windows.map((w) => {
			const value = w.display ?? "자료 부족", period = w.period === "3m" ? "3개월" : "1주일", title = `${label} · ${period} 관측 수익률 산술평균 · ${value} · 요청 ${w.start}–${w.end} · 실제 ${w.observedStart ?? "없음"}–${w.observedEnd ?? "없음"} · ${w.count}개 관측 · 연율 % · 결측·공휴일 완전성 미확인 · 채권 가격평균·투자수익률 아님`;
			return /* @__PURE__ */ (0, import_jsx_runtime$19.jsxs)("span", {
				"data-yield-average-period": w.period,
				"data-yield-average-status": w.status,
				"aria-label": title,
				children: [
					period,
					" 평균 ",
					/* @__PURE__ */ (0, import_jsx_runtime$19.jsx)("span", { children: value })
				]
			}, w.period);
		}), showHelp && /* @__PURE__ */ (0, import_jsx_runtime$19.jsx)(MarketAverageHelp, {
			label,
			windows,
			kind: "yield"
		})]
	});
}
var import_jsx_runtime$19, treasuryAverageWindows;
function init_TreasuryAverages() {
	return (init_TreasuryAverages = __esmMin((() => {
		init_MarketDataHelp();
		init_yieldWindowAverage();
		import_jsx_runtime$19 = require_jsx_runtime();
		treasuryAverageWindows = (points, asOf) => ["3m", "7d"].map((period) => yieldWindowAverage(points, asOf, period));
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/refreshPreferences.ts
function browserStorage() {
	try {
		return typeof localStorage === "undefined" ? void 0 : localStorage;
	} catch {
		return;
	}
}
/** Read only. Inherit an existing asset preference until explicitly changed here. */
function readTreasuryRefreshMode(storage = browserStorage()) {
	try {
		const raw = storage?.getItem("stockpin:treasury-refresh-minutes") ?? storage?.getItem("stockpin:asset-refresh-minutes") ?? null, n = readRefreshMinutes(raw);
		return n === 0 ? "off" : n === 3 ? "3" : "5";
	} catch {
		return "5";
	}
}
/** Never overwrite the asset preference; acknowledge only the exact read-back. */
function saveTreasuryRefreshMode(mode, storage = browserStorage()) {
	if (![
		"off",
		"3",
		"5"
	].includes(mode) || !storage) return false;
	try {
		storage.setItem(TREASURY_REFRESH_KEY, mode);
		return storage.getItem(TREASURY_REFRESH_KEY) === mode;
	} catch {
		return false;
	}
}
var TREASURY_REFRESH_KEY;
function init_refreshPreferences() {
	return (init_refreshPreferences = __esmMin((() => {
		TREASURY_REFRESH_KEY = "stockpin:treasury-refresh-minutes";
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/treasury-curve.css
function init_treasury_curve() {
	return (init_treasury_curve = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-treasury/treasury-curve.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/treasuryPlot.ts
function miniSegments(points, window) {
	if (window) {
		const start = Date.parse(window.from), end = Date.parse(window.through);
		if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) return [];
		const filtered = points.filter((p) => p.date >= window.from && p.date <= window.through);
		if (filtered.some((p, i) => !Number.isFinite(Date.parse(p.date)) || i > 0 && p.date <= filtered[i - 1].date || p.value !== null && !Number.isFinite(Number(p.value)))) return [];
		const numeric = [...filtered.flatMap((p) => p.value === null ? [] : [Number(p.value)]), ...(window.domain ?? []).filter(Number.isFinite)];
		if (!numeric.length) return [];
		const lo = Math.min(...numeric), hi = Math.max(...numeric), segments = [];
		let previous = null;
		for (const p of filtered) {
			if (p.value === null) {
				previous = null;
				continue;
			}
			if (previous === null || Date.parse(p.date) - Date.parse(previous) > 864e5) segments.push([]);
			segments.at(-1).push({
				x: 4 + (end === start ? .5 : (Date.parse(p.date) - start) / (end - start)) * 88,
				y: 4 + (hi === lo ? .5 : (hi - Number(p.value)) / (hi - lo)) * 24
			});
			previous = p.date;
		}
		return segments;
	}
	const numeric = points.flatMap((p) => p.value === null ? [] : [Number(p.value)]);
	if (!numeric.length) return [];
	const lo = Math.min(...numeric), hi = Math.max(...numeric), start = Date.parse(points[0].date), end = Date.parse(points.at(-1).date);
	const segments = [];
	let previous = false;
	for (const p of points) {
		if (p.value === null) {
			previous = false;
			continue;
		}
		if (!previous) segments.push([]);
		segments.at(-1).push({
			x: 4 + (end === start ? .5 : (Date.parse(p.date) - start) / (end - start)) * 88,
			y: 4 + (hi === lo ? .5 : (hi - Number(p.value)) / (hi - lo)) * 24
		});
		previous = true;
	}
	return segments;
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/france/aft-tec10-capture.json
var schema, series, sourceUrl, unit, instrumentKind, extractionMethod, sourceTitleAsOf, recordedAt, receivedAt, publicationTime, automaticRefresh, sourceFragmentSha256, sourceOriginalHtmlVerified, observations;
function init_aft_tec10_capture() {
	return (init_aft_tec10_capture = __esmMin((() => {
		schema = "stockpin.aft-tec10-extract.v1";
		series = "TEC10";
		sourceUrl = "https://www.aft.gouv.fr/fr/tec-10-du-jour";
		unit = "annual-percent";
		instrumentKind = "constant-maturity-reference-index";
		extractionMethod = "preserved-web-extract-fragment";
		sourceTitleAsOf = "2026-11-20";
		recordedAt = "2026-11-23T09:54:37.699Z";
		receivedAt = null;
		publicationTime = null;
		automaticRefresh = false;
		sourceFragmentSha256 = "cf55c1b380ad04c98ed59b8322c1cec3c72fd04ed7444e02361c0c374cbfb8eb";
		sourceOriginalHtmlVerified = false;
		observations = [
			{
				"date": "2026-11-02",
				"value": "4.91",
				"sourceDate": "02 novembre 2026",
				"sourceValue": "4,91 %"
			},
			{
				"date": "2026-11-03",
				"value": "4.93",
				"sourceDate": "03 novembre 2026",
				"sourceValue": "4,93 %"
			},
			{
				"date": "2026-11-04",
				"value": "4.88",
				"sourceDate": "04 novembre 2026",
				"sourceValue": "4,88 %"
			},
			{
				"date": "2026-11-05",
				"value": "4.75",
				"sourceDate": "05 novembre 2026",
				"sourceValue": "4,75 %"
			},
			{
				"date": "2026-11-06",
				"value": "4.76",
				"sourceDate": "06 novembre 2026",
				"sourceValue": "4,76 %"
			},
			{
				"date": "2026-11-09",
				"value": "4.79",
				"sourceDate": "09 novembre 2026",
				"sourceValue": "4,79 %"
			},
			{
				"date": "2026-11-10",
				"value": "4.66",
				"sourceDate": "10 novembre 2026",
				"sourceValue": "4,66 %"
			},
			{
				"date": "2026-11-11",
				"value": "4.76",
				"sourceDate": "11 novembre 2026",
				"sourceValue": "4,76 %"
			},
			{
				"date": "2026-11-12",
				"value": "4.76",
				"sourceDate": "12 novembre 2026",
				"sourceValue": "4,76 %"
			},
			{
				"date": "2026-11-13",
				"value": "4.89",
				"sourceDate": "13 novembre 2026",
				"sourceValue": "4,89 %"
			},
			{
				"date": "2026-11-16",
				"value": "4.93",
				"sourceDate": "16 novembre 2026",
				"sourceValue": "4,93 %"
			},
			{
				"date": "2026-11-17",
				"value": "4.91",
				"sourceDate": "17 novembre 2026",
				"sourceValue": "4,91 %"
			},
			{
				"date": "2026-11-18",
				"value": "4.84",
				"sourceDate": "18 novembre 2026",
				"sourceValue": "4,84 %"
			},
			{
				"date": "2026-11-19",
				"value": "4.88",
				"sourceDate": "19 novembre 2026",
				"sourceValue": "4,88 %"
			},
			{
				"date": "2026-11-20",
				"value": "4.87",
				"sourceDate": "20 novembre 2026",
				"sourceValue": "4,87 %"
			}
		];
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/TreasuryMiniChart.tsx
function TreasuryMiniChart({ points, asOf, label, period = "7d" }) {
	const through = asOf > snapshotEnd ? asOf : snapshotEnd;
	const axis = yieldWindowAverage([], through, period);
	const refs = ["7d", "3m"].map((period) => yieldWindowAverage(points, asOf, period)).flatMap((w) => w.status === "observations" && w.exactNumerator !== void 0 && w.exactDenominator !== void 0 ? [{
		...w,
		value: Number(w.exactNumerator) / Number(w.exactDenominator)
	}] : []).filter((w) => Number.isFinite(w.value));
	const visible = points.filter((p) => p.date >= axis.start && p.date <= through), numeric = [...visible.flatMap((p) => p.value === null ? [] : [Number(p.value)]), ...refs.map((w) => w.value)];
	const segments = miniSegments(points, {
		from: axis.start,
		through,
		domain: refs.map((w) => w.value)
	}), lo = Math.min(...numeric), hi = Math.max(...numeric);
	const y = (value) => 4 + (hi === lo ? .5 : (hi - value) / (hi - lo)) * 24;
	return /* @__PURE__ */ (0, import_jsx_runtime$18.jsxs)("svg", {
		viewBox: "0 0 96 32",
		preserveAspectRatio: "xMinYMid meet",
		role: "img",
		"data-treasury-window-start": axis.start,
		"data-treasury-window-end": through,
		"data-source-asof": asOf,
		"data-observation-count": visible.filter((p) => p.value !== null).length,
		"aria-label": `${label} · 공통 달력 ${period === "7d" ? "1주" : "3개월"} 표시 ${axis.start}–${through} · 원천 기준 ${asOf} · 실제 ${visible.filter((p) => p.value !== null).length}개 관측 · 없는 날/결측은 채우지 않으며 휴장 구분 미확인 · 수평선은 원천 기준일의 기간 관측 수익률 평균, 연 %`,
		children: [
			[
				4,
				16,
				28
			].map((v) => /* @__PURE__ */ (0, import_jsx_runtime$18.jsx)("line", {
				x1: "4",
				x2: "92",
				y1: v,
				y2: v,
				stroke: "currentColor",
				strokeOpacity: "0.2",
				strokeDasharray: "3 3",
				"aria-hidden": "true"
			}, v)),
			refs.map((w) => /* @__PURE__ */ (0, import_jsx_runtime$18.jsx)("line", {
				"data-yield-reference": w.period,
				"data-sample-count": w.count,
				"data-average-start": w.start,
				"data-average-end": w.end,
				x1: "4",
				x2: "92",
				y1: y(w.value),
				y2: y(w.value),
				stroke: "currentColor",
				strokeOpacity: w.period === "3m" ? ".8" : ".5",
				strokeDasharray: "3 3",
				"aria-label": `${w.period === "3m" ? "3개월" : "1주일"} 실제 ${w.count}개 관측 평균 ${w.display}`
			}, w.period)),
			segments.map((s, i) => s.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime$18.jsx)("polyline", { points: s.map((p) => `${p.x},${p.y}`).join(" ") }, i) : /* @__PURE__ */ (0, import_jsx_runtime$18.jsx)("circle", {
				cx: s[0].x,
				cy: s[0].y,
				r: "1.5",
				fill: "currentColor"
			}, i))
		]
	});
}
var import_jsx_runtime$18, snapshotEnd;
function init_TreasuryMiniChart() {
	return (init_TreasuryMiniChart = __esmMin((() => {
		init_yieldWindowAverage();
		init_curve_release();
		init_mof_jgb_capture();
		init_bok_ktb_capture();
		init_aft_tec10_capture();
		init_chinabond_government_capture();
		import_jsx_runtime$18 = require_jsx_runtime();
		snapshotEnd = [
			curve_release_default.range.through,
			...observations$1.map((x) => x.date),
			...observations$2.map((x) => x.date),
			...observations.map((x) => x.date),
			...observations$3.map((x) => x.date)
		].sort().at(-1);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/PublicTreasuryCurve.tsx
/** Public, credential-free captured observations; rendering performs no fetch. */
function PublicTreasuryCurve({ snapshot = curve_release_default, actions, supply, active = true, interest, onlyInterest = false } = {}) {
	if (onlyInterest && !TREASURY_INTEREST_IDS.some((id) => interest?.ids.includes(id))) return null;
	if (supply) return /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(LiveTreasury, {
		supply,
		active,
		interest,
		onlyInterest
	});
	let view;
	try {
		view = projectTreasuryCurve(decodeTreasuryCurve(snapshot, (/* @__PURE__ */ new Date()).toISOString()));
	} catch {
		return /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("section", {
			"aria-label": "채권",
			children: [/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("h2", { children: "미국 국채" }), /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("p", {
				role: "alert",
				children: "공개 국채자료 확인 필요 · 대체 자료 없음"
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(TreasuryCurveReading, {
		view,
		actions,
		interest,
		onlyInterest
	});
}
/** Render-only view from the already admitted shared curve owner. */
function TreasuryCurveReading({ view, actions, interest, onlyInterest = false, supplyMode = "snapshot" }) {
	const rows = view.rows.filter((row) => !onlyInterest || interest?.ids.includes(`treasury-us:${row.id}`));
	const [detailId, setDetailId] = (0, import_react$16.useState)(null), opener = (0, import_react$16.useRef)(null), panelId = (0, import_react$16.useId)();
	const pendingCloseFocus = (0, import_react$16.useRef)(null);
	const selected = rows.find((row) => row.id === detailId);
	(0, import_react$16.useLayoutEffect)(() => {
		const pending = pendingCloseFocus.current;
		if (detailId !== null || !pending) return;
		pendingCloseFocus.current = null;
		const { target, owner, previousActive } = pending;
		if (!target.isConnected || target.disabled || target.ownerDocument !== owner || target.closest("[hidden],[inert]") || owner.querySelector("dialog:modal")) return;
		const current = owner.activeElement;
		if (current !== target && current !== previousActive && current !== owner.body && current !== owner.documentElement) return;
		const view = owner.defaultView;
		if (target.getClientRects().length === 0) return;
		if (view) {
			const targetStyle = view.getComputedStyle(target);
			if (targetStyle.display === "none" || targetStyle.visibility !== "visible" || Number(targetStyle.opacity) === 0) return;
			for (let attempt = 0; attempt < 2; attempt++) {
				const rect = target.getBoundingClientRect();
				let top = 0, bottom = view.innerHeight, scroller = owner.scrollingElement;
				for (let node = target.parentElement; node && node !== owner.scrollingElement; node = node.parentElement) {
					const style = view.getComputedStyle(node), box = node.getBoundingClientRect();
					if (/auto|scroll|hidden|clip/.test(style.overflowY)) {
						top = Math.max(top, box.top + node.clientTop);
						bottom = Math.min(bottom, box.top + node.clientTop + node.clientHeight);
					}
					if (scroller === owner.scrollingElement && /auto|scroll/.test(style.overflowY) && node.scrollHeight > node.clientHeight) scroller = node;
				}
				const scope = target.closest(".public-treasury-curve");
				for (const heading of [owner.querySelector(".window-toolbar"), scope?.querySelector(":scope > header.public-reference-heading-title")]) {
					if (!heading || heading.contains(target)) continue;
					const style = view.getComputedStyle(heading), box = heading.getBoundingClientRect();
					if ((style.position === "fixed" || style.position === "sticky") && (box.top <= top || box.top < bottom && box.top < rect.bottom && box.bottom > rect.top) && box.bottom > top && box.left < rect.right && box.right > rect.left) top = box.bottom;
				}
				if (!scroller || !Number.isFinite(top) || !Number.isFinite(bottom) || bottom <= top || ![rect.top, rect.bottom].every(Number.isFinite)) break;
				const neededDelta = rect.top < top ? rect.top - top : rect.bottom > bottom ? rect.bottom - bottom : 0;
				const delta = neededDelta < 0 ? Math.floor(neededDelta) : Math.ceil(neededDelta);
				if (!delta) break;
				scroller.scrollBy({
					top: delta,
					behavior: "instant"
				});
			}
		}
		target.focus({ preventScroll: true });
	}, [detailId]);
	(0, import_react$16.useEffect)(() => {
		if (detailId && !rows.some((row) => row.id === detailId)) setDetailId(null);
	}, [detailId, rows]);
	const closeDetail = () => {
		const target = opener.current;
		pendingCloseFocus.current = target ? {
			target,
			owner: target.ownerDocument,
			previousActive: target.ownerDocument.activeElement
		} : null;
		setDetailId(null);
	};
	if (!rows.length) return null;
	const countryDetails = /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)(import_jsx_runtime$17.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(MarketMetricNote, {
			meaning: "미국 정부가 자금을 빌리기 위해 발행하는 채권입니다.",
			observedAt: view.observedAt,
			source: view.sources.at(-1).url
		}),
		/* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("p", { children: [
			"자료 기준일 ",
			view.asOf,
			" · 원문 수신 ",
			view.observedAt,
			". 수신시각은 수익률의 산출시각이 아닙니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("p", { children: "변동값은 직전 제공 관측일의 수익률과의 차이(%p)이며 상대변동률(%)이나 채권 투자수익률이 아닙니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("p", { children: [supplyMode === "snapshot" ? "저장된 일별 수익률이며 자동 갱신하지 않습니다." : "갱신 여부는 연결된 공급과 화면의 갱신 설정을 따릅니다.", " 실시간 수익률이 아닙니다. 현재 대비 지연 시간·다음 갱신시각은 미확인입니다."] })
	] });
	const countryHelp = /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "미국 국채",
		brief: "미국 정부가 발행하는 채권의 수익률입니다.",
		asOf: view.asOf,
		receivedAt: view.observedAt,
		sourceUrl: view.sources.at(-1).url,
		summary: [
			"미국 국채 · 만기별 수익률(%)",
			`기준 ${view.asOf}`,
			supplyMode === "snapshot" ? "보관자료 · 자동 갱신 없음" : "일별 자료 · 갱신은 설정에 따름"
		],
		children: countryDetails
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("section", {
		className: "public-treasury-curve",
		"aria-label": "채권",
		"data-treasury-curve-asof": view.asOf,
		children: [
			!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
						"aria-hidden": "true",
						children: "🇺🇸"
					}), " 미국 국채"] }),
					countryHelp,
					actions
				]
			}),
			onlyInterest && actions,
			/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("dl", {
				className: "public-treasury-curve-list",
				children: rows.map((row, rowIndex) => {
					const points = row.historyPoints ?? row.points, averageWindows = treasuryAverageWindows(points, view.asOf);
					return /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("div", {
						"data-treasury-tenor": row.id,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("button", {
								type: "button",
								className: "treasury-detail-open",
								"aria-label": `${row.label} 상세 추이`,
								"aria-expanded": detailId === row.id,
								"aria-controls": detailId === row.id ? panelId : void 0,
								onClick: (event) => {
									pendingCloseFocus.current = null;
									opener.current = event.currentTarget;
									setDetailId(row.id);
								},
								children: row.label
							}), /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(MarketAverageHelp, {
								label: row.label,
								windows: averageWindows,
								kind: "yield",
								itemHelp: {
									brief: "미국 정부가 발행하는 채권의 수익률입니다.",
									asOf: view.asOf,
									receivedAt: view.observedAt,
									sourceUrl: view.sources.at(-1).url
								},
								children: onlyInterest && rowIndex === 0 && countryDetails
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("dd", {
								className: "treasury-curve-trend",
								"data-direction": row.direction,
								children: /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(TreasuryMiniChart, {
									points,
									asOf: view.asOf,
									label: row.label
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(TreasuryAverages, {
								points,
								asOf: view.asOf,
								label: row.label,
								windows: averageWindows,
								showHelp: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("dd", {
								className: interest ? "treasury-curve-quote" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
										className: "treasury-curve-value",
										"aria-label": `${view.asOf} · ${row.rawValue ?? "미제공"} · 연율 %`,
										children: row.valueText
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
										className: "treasury-curve-change",
										"data-direction": row.direction,
										"aria-label": row.comparisonDate ? `${row.comparisonDate} 대비 수익률 차이 · %p(퍼센트포인트) · 상대변동률(%) 아님` : "이전 관측 비교 미확인",
										children: row.changeText
									}),
									interest && /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("button", {
										type: "button",
										className: "treasury-curve-interest",
										"aria-pressed": interest.ids.includes(`treasury-us:${row.id}`),
										"aria-label": `${row.label} 관심 ${interest.ids.includes(`treasury-us:${row.id}`) ? "해제" : "추가"}`,
										onClick: () => interest.onToggle(`treasury-us:${row.id}`),
										children: /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(AppIcon, {
											icon: Heart,
											size: 18
										})
									})
								]
							})
						]
					}, row.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(TreasuryHistoryDetail, {
				id: panelId,
				label: selected.label,
				points: selected.historyPoints ?? selected.points,
				asOf: view.asOf,
				receivedAt: view.observedAt,
				sourceUrl: view.sources.at(-1).url,
				onClose: closeDetail
			}, selected.id)
		]
	});
}
function LiveTreasury({ supply, active, interest, onlyInterest }) {
	const snapshot = (0, import_react$16.useSyncExternalStore)(supply.subscribe, supply.getSnapshot, supply.getSnapshot);
	const [minutes, setMinutes] = (0, import_react$16.useState)(() => readTreasuryRefreshMode()), [ready, setReady] = (0, import_react$16.useState)(false), [preferenceSaved, setPreferenceSaved] = (0, import_react$16.useState)(true);
	const refresh = async () => {
		if (await supply.refresh()) setReady(true);
	};
	(0, import_react$16.useEffect)(() => {
		let timer, disposed = false, generation = 0;
		const clear = () => {
			if (timer !== void 0) {
				clearTimeout(timer);
				timer = void 0;
			}
		};
		const schedule = () => {
			clear();
			if (!disposed && active && ready && minutes !== "off" && document.visibilityState === "visible") {
				const owner = generation;
				timer = setTimeout(async () => {
					if (disposed || !active || owner !== generation || document.visibilityState !== "visible") return;
					timer = void 0;
					try {
						await supply.refresh();
					} finally {
						if (owner === generation) schedule();
					}
				}, Number(minutes) * 6e4);
			}
		};
		const visibility = () => {
			generation++;
			if (active && document.visibilityState === "visible") schedule();
			else {
				clear();
				supply.cancel();
			}
		};
		const hide = () => {
			generation++;
			clear();
			supply.cancel();
		};
		const leave = () => {
			disposed = true;
			hide();
		};
		if (!active) hide();
		schedule();
		document.addEventListener("visibilitychange", visibility);
		window.addEventListener("pagehide", hide);
		window.addEventListener("pageshow", visibility);
		return () => {
			leave();
			document.removeEventListener("visibilitychange", visibility);
			window.removeEventListener("pagehide", hide);
			window.removeEventListener("pageshow", visibility);
		};
	}, [
		supply,
		minutes,
		ready,
		active
	]);
	(0, import_react$16.useEffect)(() => () => {
		supply.cancel();
	}, [supply]);
	return /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(TreasuryCurveReading, {
		view: snapshot.view,
		supplyMode: "refreshable",
		interest,
		onlyInterest,
		actions: /* @__PURE__ */ (0, import_jsx_runtime$17.jsxs)("div", {
			className: "treasury-live-actions",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("button", {
					type: "button",
					"aria-label": "국채 새로고침",
					disabled: !active || snapshot.pending,
					onClick: () => {
						refresh();
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(AppIcon, {
						icon: RefreshCw,
						size: 16
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$17.jsx)(SingleChoice, {
					label: "국채 자동 갱신",
					value: minutes,
					options: [
						{
							value: "off",
							label: "끔"
						},
						{
							value: "3",
							label: "3분"
						},
						{
							value: "5",
							label: "5분"
						}
					],
					onChange: (value) => {
						if (value !== "off" && value !== "3" && value !== "5") return;
						setMinutes(value);
						setPreferenceSaved(saveTreasuryRefreshMode(value));
					}
				}),
				!preferenceSaved ? /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
					role: "status",
					children: "이 화면만 적용"
				}) : null,
				snapshot.pending ? /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
					role: "status",
					children: "확인 중"
				}) : snapshot.error ? /* @__PURE__ */ (0, import_jsx_runtime$17.jsx)("span", {
					role: "status",
					children: "이전 자료 유지"
				}) : null
			]
		})
	});
}
var import_react$16, import_jsx_runtime$17, TREASURY_INTEREST_IDS;
function init_PublicTreasuryCurve() {
	return (init_PublicTreasuryCurve = __esmMin((() => {
		init_TreasuryHistoryDetail();
		init_TreasuryAverages();
		import_react$16 = require_react();
		init_refreshPreferences();
		init_refresh_cw(), init_heart();
		init_AppIcon();
		init_SingleChoice();
		init_MarketMetricNote();
		init_curve_release();
		init_curve();
		init_MarketDataHelp();
		init_treasury_curve();
		import_jsx_runtime$17 = require_jsx_runtime();
		init_TreasuryMiniChart();
		TREASURY_INTEREST_IDS = TREASURY_CURVE_IDS.map((id) => `treasury-us:${id}`);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/korea/PublicKoreaTreasury.tsx
function PublicKoreaTreasury({ interest, onlyInterest = false } = {}) {
	let v;
	try {
		v = readKoreaTreasury();
	} catch {
		v = null;
	}
	const rows = v?.rows.filter((r) => !onlyInterest || interest?.ids.includes(r.id)) ?? [];
	const [detailId, setDetailId] = (0, import_react$15.useState)(null), opener = (0, import_react$15.useRef)(null), panelId = (0, import_react$15.useId)();
	const selected = rows.find((row) => row.id === detailId);
	(0, import_react$15.useEffect)(() => {
		if (detailId && !rows.some((row) => row.id === detailId)) setDetailId(null);
	}, [detailId, rows]);
	const closeDetail = () => {
		setDetailId(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!v) return onlyInterest ? null : /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("p", {
		role: "alert",
		children: "한국 국채 자료 확인 필요 · 대체값 없음"
	});
	if (!rows.length) return null;
	const countryDetails = /* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)(import_jsx_runtime$16.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("p", { children: "한국은행 일일 금융시장 주요지표에 재게시된 금융투자협회 최종호가수익률입니다. 국고채 3년·5년, 단위 연 %. 회사채·통안증권·예금금리가 아닙니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("p", { children: [
			"자료 기준일 ",
			v.asOf,
			", 문서 발행일 ",
			v.publicationDate,
			". 발행일이나 수신시각을 수익률의 기준일로 바꾸지 않습니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("p", { children: [
			"원문 수신 ",
			v.receivedAt,
			". 저장된 일별 자료이며 실시간·자동 갱신 공급이 아닙니다. 정확한 공표시각·현재 대비 지연·다음 갱신시각은 미확인입니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("p", { children: [
			"실제 관측 ",
			v.observations.length,
			"일 · ",
			v.observations[0].date,
			"–",
			v.asOf,
			". 변동은 ",
			rows[0].comparisonDate,
			" 대비 수익률 차이(%p)이며 상대변동률(%)·채권 투자수익률이 아닙니다. 원문 Excel의 소수 세 자리 표시를 따르며 원시 숫자 문자열은 별도 보존합니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("p", { children: "이 문서는 국고채 두 만기만 제공합니다. 없는 1·10·30년 수익률이나 관측 날짜를 생성하지 않습니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("a", {
			href: v.sourceUrl,
			target: "_blank",
			rel: "noreferrer",
			children: "한국은행 원문 Excel"
		}) })
	] });
	const countryHelp = /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "한국 국채",
		brief: "한국 국고채의 만기별 최종호가수익률입니다.",
		asOf: v.asOf,
		receivedAt: v.receivedAt,
		sourceUrl: v.pageUrl,
		children: countryDetails
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("section", {
		className: "public-treasury-curve public-korea-treasury",
		"aria-label": "한국 국채",
		"data-korea-treasury-asof": v.asOf,
		children: [
			!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("span", {
					"aria-hidden": "true",
					children: "🇰🇷"
				}), " 한국 국채"] }), countryHelp]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("dl", {
				className: "public-treasury-curve-list",
				children: rows.map((r, rowIndex) => {
					const pts = v.observations.map((o) => ({
						date: o.date,
						value: o.values[r.tenor]
					})), direction = r.changeText.startsWith("-") ? "down" : r.changeText.startsWith("+") ? "up" : "flat", averageWindows = treasuryAverageWindows(pts, v.asOf);
					return /* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("div", {
						"data-korea-treasury-tenor": r.tenor,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("button", {
								type: "button",
								className: "treasury-detail-open",
								"aria-label": `${r.label} 상세 추이`,
								"aria-expanded": detailId === r.id,
								"aria-controls": detailId === r.id ? panelId : void 0,
								onClick: (event) => {
									opener.current = event.currentTarget;
									setDetailId(r.id);
								},
								children: r.label
							}), /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(MarketAverageHelp, {
								label: r.label,
								windows: averageWindows,
								kind: "yield",
								itemHelp: {
									brief: "한국 국고채의 만기별 최종호가수익률입니다.",
									asOf: v.asOf,
									receivedAt: v.receivedAt,
									sourceUrl: v.pageUrl
								},
								children: onlyInterest && rowIndex === 0 && countryDetails
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("dd", {
								className: "treasury-curve-trend",
								"data-direction": direction,
								children: /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(TreasuryMiniChart, {
									points: pts,
									asOf: v.asOf,
									label: r.label
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(TreasuryAverages, {
								points: pts,
								asOf: v.asOf,
								label: r.label,
								windows: averageWindows,
								showHelp: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("dd", {
								className: interest ? "treasury-curve-quote" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$16.jsxs)("span", {
										className: "treasury-curve-value",
										"aria-label": `${v.asOf} · 국고채 · 연 %`,
										children: [r.value, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("span", {
										className: "treasury-curve-change",
										"data-direction": direction,
										"aria-label": `${r.comparisonDate} 대비 수익률 차이 · 퍼센트포인트`,
										children: r.changeText
									}),
									interest && /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)("button", {
										type: "button",
										className: "treasury-curve-interest",
										"aria-pressed": interest.ids.includes(r.id),
										"aria-label": `${r.label} 관심 ${interest.ids.includes(r.id) ? "해제" : "추가"}`,
										onClick: () => interest.onToggle(r.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(AppIcon, {
											icon: Heart,
											size: 18
										})
									})
								]
							})
						]
					}, r.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime$16.jsx)(TreasuryHistoryDetail, {
				id: panelId,
				label: selected.label,
				points: v.observations.map((observation) => ({
					date: observation.date,
					value: observation.values[selected.tenor]
				})),
				asOf: v.asOf,
				receivedAt: v.receivedAt,
				sourceUrl: v.sourceUrl,
				sourceLabel: "한국은행 원문 Excel",
				onClose: closeDetail
			}, selected.id)
		]
	});
}
var import_react$15, import_jsx_runtime$16;
function init_PublicKoreaTreasury() {
	return (init_PublicKoreaTreasury = __esmMin((() => {
		import_react$15 = require_react();
		init_TreasuryHistoryDetail();
		init_TreasuryAverages();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_reader();
		init_TreasuryMiniChart();
		init_treasury_curve();
		import_jsx_runtime$16 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/japan/japan-treasury.css
function init_japan_treasury() {
	return (init_japan_treasury = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-treasury/japan/japan-treasury.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/japan/PublicJapanTreasury.tsx
/** Independent Japanese daily capture; never borrows the US supply or its refresh controls. */
function PublicJapanTreasury({ interest, onlyInterest = false } = {}) {
	let view;
	try {
		view = readJapanTreasury();
	} catch {
		view = null;
	}
	const rows = view?.rows.filter((row) => onlyInterest ? interest?.ids.includes(row.id) : DEFAULT_JAPAN_TENORS.has(row.tenor)) ?? [];
	const [detailId, setDetailId] = (0, import_react$14.useState)(null), opener = (0, import_react$14.useRef)(null), panelId = (0, import_react$14.useId)();
	const selected = rows.find((row) => row.id === detailId);
	(0, import_react$14.useEffect)(() => {
		if (detailId && !rows.some((row) => row.id === detailId)) setDetailId(null);
	}, [detailId, rows]);
	const closeDetail = () => {
		setDetailId(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!view) return onlyInterest ? null : /* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("section", {
		"aria-label": "일본 국채",
		children: [/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("h2", { children: "일본 국채" }), /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("p", {
			role: "alert",
			children: "일본 국채 자료 확인 필요 · 대체 자료 없음"
		})]
	});
	if (!rows.length) return null;
	const interactive = interest && typeof interest.onToggle === "function";
	const countryDetails = /* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)(import_jsx_runtime$15.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("p", { children: "일본 재무성(MOF)의 고정만기 JGB 수익률입니다. 일본증권업협회(JSDA)의 유통시장 고정금리 국채 가격을 기초로 산출하며 반기복리 방식입니다. 단위는 수익률 %입니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("p", { children: [
			"기준일 ",
			view.asOf,
			". MOF 안내의 가격 기준은 일본 현지 15시, 공표 일정은 다음 영업일 9:30입니다. 이 자료의 정확한 공표시각은 확인되지 않았습니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("p", { children: [
			"수신시각 ",
			/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("time", {
				dateTime: view.receivedAt,
				children: view.receivedAt
			}),
			". 일별 자료를 저장한 화면이며 자동 갱신되지 않습니다. 수신 파일의 마지막 기준일 이후 값은 만들지 않습니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("p", { children: [
			"보관 범위 ",
			view.observations[0].date,
			"–",
			view.asOf,
			", 실제 관측 ",
			view.observations.length,
			"일. 변동값은 직전 제공 관측일의 수익률과의 차이(%p)이며 상대변동률(%)이나 채권 투자수익률이 아닙니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("p", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("a", {
				href: view.sourceUrl,
				target: "_blank",
				rel: "noreferrer",
				children: "MOF 원문 CSV"
			}),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("a", {
				href: view.methodologyUrl,
				target: "_blank",
				rel: "noreferrer",
				children: "MOF·JSDA 산출 방법"
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("p", { children: "미니추이와 변동 표시는 MOF 보관 원자료로 앱에서 구성한 것이며 MOF 공식 화면이 아닙니다. 원문 수익률·날짜는 보존합니다." })
	] });
	const countryHelp = /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "일본 국채",
		brief: "일본 정부가 발행하는 국채의 수익률입니다.",
		asOf: view.asOf,
		receivedAt: view.receivedAt,
		sourceUrl: view.sourceUrl,
		description: "MOF 고정만기 국채 수익률 · 일별 수신 자료",
		children: countryDetails
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("section", {
		className: "public-treasury-curve public-japan-treasury",
		"aria-label": "일본 국채",
		"data-japan-treasury-asof": view.asOf,
		children: [
			!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("span", {
						"aria-hidden": "true",
						children: "🇯🇵"
					}), " 일본 국채"] }),
					countryHelp,
					/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("a", {
						className: "japan-treasury-source",
						href: view.sourceUrl,
						"aria-label": "일본 재무성 원문 CSV",
						target: "_blank",
						rel: "noreferrer",
						children: "MOF"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("dl", {
				className: "public-treasury-curve-list",
				children: rows.map((row, rowIndex) => {
					const points = view.observations.map((observation) => ({
						date: observation.date,
						value: observation.values[row.tenor]
					})), direction = row.changeText?.startsWith("-") ? "down" : row.changeText?.startsWith("+") ? "up" : row.changeText === null ? "unknown" : "flat", averageWindows = treasuryAverageWindows(points, view.asOf);
					return /* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("div", {
						"data-japan-treasury-tenor": row.tenor,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("button", {
								type: "button",
								className: "treasury-detail-open",
								"aria-label": `일본 국채 ${row.label} 상세 추이`,
								"aria-expanded": detailId === row.id,
								"aria-controls": detailId === row.id ? panelId : void 0,
								onClick: (event) => {
									opener.current = event.currentTarget;
									setDetailId(row.id);
								},
								children: ["일본 국채 ", row.label]
							}), /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(MarketAverageHelp, {
								label: `일본 국채 ${row.label}`,
								windows: averageWindows,
								kind: "yield",
								itemHelp: {
									brief: "일본 정부가 발행하는 국채의 수익률입니다.",
									asOf: view.asOf,
									receivedAt: view.receivedAt,
									sourceUrl: view.sourceUrl
								},
								children: onlyInterest && rowIndex === 0 && countryDetails
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("dd", {
								className: "treasury-curve-trend",
								"data-direction": direction,
								children: /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(TreasuryMiniChart, {
									points,
									asOf: view.asOf,
									label: `일본 국채 ${row.label}`
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(TreasuryAverages, {
								points,
								asOf: view.asOf,
								label: `일본 국채 ${row.label}`,
								windows: averageWindows,
								showHelp: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("dd", {
								className: interactive ? "treasury-curve-quote" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$15.jsxs)("span", {
										className: "treasury-curve-value",
										"aria-label": `${view.asOf} · 일본 국채 ${row.label} 수익률`,
										children: [row.rawValue, "%"]
									}),
									row.changeText !== null && /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("span", {
										className: "treasury-curve-change",
										"data-direction": row.changeText.startsWith("-") ? "down" : row.changeText.startsWith("+") ? "up" : "flat",
										"aria-label": `${row.comparisonDate} 대비 수익률 차이 · %p(퍼센트포인트) · 상대변동률(%) 아님`,
										children: row.changeText.replace(/ pp$/, "%p")
									}),
									interactive && /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)("button", {
										type: "button",
										className: "treasury-curve-interest",
										"aria-pressed": interest.ids.includes(row.id),
										"aria-label": `일본 국채 ${row.label} 관심 ${interest.ids.includes(row.id) ? "해제" : "추가"}`,
										onClick: () => interest.onToggle(row.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(AppIcon, {
											icon: Heart,
											size: 18
										})
									})
								]
							})
						]
					}, row.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime$15.jsx)(TreasuryHistoryDetail, {
				id: panelId,
				label: `일본 국채 ${selected.label}`,
				points: view.observations.map((observation) => ({
					date: observation.date,
					value: observation.values[selected.tenor]
				})),
				asOf: view.asOf,
				receivedAt: view.receivedAt,
				sourceUrl: view.sourceUrl,
				sourceLabel: "일본 재무성 원문",
				onClose: closeDetail
			}, selected.id)
		]
	});
}
var import_react$14, import_jsx_runtime$15, DEFAULT_JAPAN_TENORS;
function init_PublicJapanTreasury() {
	return (init_PublicJapanTreasury = __esmMin((() => {
		import_react$14 = require_react();
		init_TreasuryHistoryDetail();
		init_TreasuryAverages();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_reader$1();
		init_TreasuryMiniChart();
		init_treasury_curve();
		init_japan_treasury();
		import_jsx_runtime$15 = require_jsx_runtime();
		DEFAULT_JAPAN_TENORS = /* @__PURE__ */ new Set([
			"1Y",
			"3Y",
			"5Y",
			"10Y",
			"30Y"
		]);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/france/aft-tec10.ts
function difference(current, previous) {
	const delta = BigInt(current.replace(".", "")) - BigInt(previous.replace(".", "")), digits = (delta < 0n ? -delta : delta).toString().padStart(3, "0");
	return `${delta > 0n ? "+" : delta < 0n ? "-" : ""}${digits.slice(0, -2)}.${digits.slice(-2)}%p`;
}
/** Preserved public web-extraction only. No live/direct-HTML receipt is fabricated. */
function readFranceTreasury(...external) {
	if (external.length) throw Error("Bundled AFT extraction only");
	if (schema !== "stockpin.aft-tec10-extract.v1" || series !== "TEC10" || sourceUrl !== "https://www.aft.gouv.fr/fr/tec-10-du-jour" || unit !== "annual-percent" || instrumentKind !== "constant-maturity-reference-index" || extractionMethod !== "preserved-web-extract-fragment" || receivedAt !== null || publicationTime !== null || automaticRefresh !== false || sourceOriginalHtmlVerified !== false || !isUTCReceivedAt(recordedAt) || !isObservationDate(sourceTitleAsOf) || !/^[a-f0-9]{64}$/.test(sourceFragmentSha256)) throw Error("Invalid AFT extraction metadata");
	let previousDate = "";
	const observations$4 = observations.map((o) => {
		if (!isObservationDate(o.date) || o.date <= previousDate || o.date > sourceTitleAsOf || sourceTitleAsOf > recordedAt.slice(0, 10) || !/^\d{4}-11-\d{2}$/.test(o.date) || o.sourceDate !== `${o.date.slice(8)} novembre ${o.date.slice(0, 4)}` || !/^-?(?:0|[1-9]\d{0,2})\.\d{2}$/.test(o.value) || !Number.isFinite(Number(o.value)) || o.sourceValue !== `${o.value.replace(".", ",")} %`) throw Error("Invalid AFT extracted observations");
		previousDate = o.date;
		return Object.freeze({ ...o });
	});
	if (observations$4.length < 2 || observations$4.at(-1).date !== sourceTitleAsOf) throw Error("Missing AFT extracted observations");
	const latest = observations$4.at(-1), previous = observations$4.at(-2);
	return Object.freeze({
		sourceUrl,
		asOf: latest.date,
		receivedAt: null,
		publicationTime: null,
		automaticRefresh: false,
		sourceOriginalHtmlVerified: false,
		provenance: "preserved-web-extract-fragment",
		observations: Object.freeze(observations$4),
		row: Object.freeze({
			id: FRANCE_TREASURY_INTEREST_IDS[0],
			tenor: "TEC10",
			label: "프랑스 국채 TEC10",
			value: latest.value,
			comparisonDate: previous.date,
			changeText: difference(latest.value, previous.value)
		})
	});
}
var FRANCE_TREASURY_INTEREST_IDS;
function init_aft_tec10() {
	return (init_aft_tec10 = __esmMin((() => {
		init_aft_tec10_capture();
		FRANCE_TREASURY_INTEREST_IDS = Object.freeze(["treasury-fr:TEC10"]);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/france/PublicFranceTreasury.tsx
function PublicFranceTreasury({ interest, onlyInterest = false } = {}) {
	let value;
	try {
		value = readFranceTreasury();
	} catch {
		value = null;
	}
	const visible = !!value && (!onlyInterest || !!interest?.ids.includes(value.row.id));
	const [detailOpen, setDetailOpen] = (0, import_react$13.useState)(false), opener = (0, import_react$13.useRef)(null), panelId = (0, import_react$13.useId)();
	(0, import_react$13.useEffect)(() => {
		if (!visible) setDetailOpen(false);
	}, [visible]);
	const closeDetail = () => {
		setDetailOpen(false);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!value) return onlyInterest ? null : /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("p", {
		role: "alert",
		children: "프랑스 국채 자료 확인 필요 · 대체값 없음"
	});
	if (!visible) return null;
	const row = value.row;
	const direction = row.changeText.startsWith("-") ? "down" : row.changeText.startsWith("+") ? "up" : "flat", points = value.observations.map((o) => ({
		date: o.date,
		value: o.value
	}));
	const averageWindows = treasuryAverageWindows(points, value.asOf);
	const countryDetails = /* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)(import_jsx_runtime$14.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("p", { children: "Agence France Trésor(AFT)의 TEC10입니다. 국채 10년 고정만기 참고금리 지수이며 개별 OAT의 체결 수익률이나 채권 투자수익률이 아닙니다. 단위 연 %입니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("p", { children: [
			"자료 기준일 ",
			value.asOf,
			". 공식 공개 페이지에서 반환된 웹 추출 내용을 보관했습니다. 원문 HTML 직접 수신은 확인되지 않았고 수신시각은 미확인입니다. 기록 파일을 만든 시각을 자료 기준·수신·공표시각으로 바꾸지 않습니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("p", { children: [
			"관측 ",
			value.observations.length,
			"일 · ",
			value.observations[0].date,
			"–",
			value.asOf,
			". 변동은 ",
			row.comparisonDate,
			" 대비 지수 금리의 차이(%p)이며 상대변동률이나 투자성과가 아닙니다. 저장된 일별 추출본이며 자동 갱신이 아닙니다. 없는 만기·장중 수치·관측 날짜를 생성하지 않습니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("a", {
			href: value.sourceUrl,
			target: "_blank",
			rel: "noreferrer",
			children: "AFT TEC10 원문"
		}) })
	] });
	const countryHelp = /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "프랑스 국채 TEC10",
		brief: "국채 10년 고정만기 참고금리 지수입니다.",
		asOf: value.asOf,
		receivedAt: value.receivedAt,
		sourceUrl: value.sourceUrl,
		summary: [
			"국채 10년 고정만기 참고금리",
			`기준 ${value.asOf}`,
			"AFT 웹 추출 보관본 · 자동 갱신 없음"
		],
		children: countryDetails
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("section", {
		className: "public-treasury-curve public-france-treasury",
		"aria-label": "프랑스 국채",
		"data-france-treasury-asof": value.asOf,
		children: [
			!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("span", {
					"aria-hidden": "true",
					children: "🇫🇷"
				}), " 프랑스 국채"] }), countryHelp]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("dl", {
				className: "public-treasury-curve-list",
				children: /* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("div", {
					"data-france-treasury-tenor": "TEC10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("button", {
							type: "button",
							className: "treasury-detail-open",
							"aria-label": `${row.label} 상세 추이`,
							"aria-expanded": detailOpen,
							"aria-controls": detailOpen ? panelId : void 0,
							onClick: (event) => {
								opener.current = event.currentTarget;
								setDetailOpen(true);
							},
							children: row.label
						}), /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(MarketAverageHelp, {
							label: row.label,
							windows: averageWindows,
							kind: "yield",
							itemHelp: {
								brief: "국채 10년 고정만기 참고금리 지수입니다.",
								asOf: value.asOf,
								receivedAt: value.receivedAt,
								sourceUrl: value.sourceUrl
							},
							children: onlyInterest && countryDetails
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("dd", {
							className: "treasury-curve-trend",
							"data-direction": direction,
							children: /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(TreasuryMiniChart, {
								points,
								asOf: value.asOf,
								label: row.label
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(TreasuryAverages, {
							points,
							asOf: value.asOf,
							label: row.label,
							windows: averageWindows,
							showHelp: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("dd", {
							className: interest ? "treasury-curve-quote" : void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime$14.jsxs)("span", {
									className: "treasury-curve-value",
									"aria-label": `${value.asOf} · TEC10 고정만기 참고지수 · 연 %`,
									children: [row.value, "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("span", {
									className: "treasury-curve-change",
									"data-direction": direction,
									"aria-label": `${row.comparisonDate} 대비 참고금리 차이 · 퍼센트포인트`,
									children: row.changeText
								}),
								interest && /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)("button", {
									type: "button",
									className: "treasury-curve-interest",
									"aria-pressed": interest.ids.includes(row.id),
									"aria-label": `${row.label} 관심 ${interest.ids.includes(row.id) ? "해제" : "추가"}`,
									onClick: () => interest.onToggle(row.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(AppIcon, {
										icon: Heart,
										size: 18
									})
								})
							]
						})
					]
				})
			}),
			detailOpen && /* @__PURE__ */ (0, import_jsx_runtime$14.jsx)(TreasuryHistoryDetail, {
				id: panelId,
				label: row.label,
				points,
				asOf: value.asOf,
				receivedAt: value.receivedAt,
				sourceUrl: value.sourceUrl,
				sourceLabel: "AFT TEC10 원문",
				description: "AFT TEC10 국채 10년 고정만기 참고금리 지수(연 %)입니다. 개별 OAT의 체결 수익률·채권 투자수익률이 아닙니다. 웹 추출 보관본이며 실시간이 아닙니다.",
				onClose: closeDetail
			})
		]
	});
}
var import_react$13, import_jsx_runtime$14;
function init_PublicFranceTreasury() {
	return (init_PublicFranceTreasury = __esmMin((() => {
		import_react$13 = require_react();
		init_TreasuryHistoryDetail();
		init_TreasuryAverages();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_TreasuryMiniChart();
		init_aft_tec10();
		init_treasury_curve();
		import_jsx_runtime$14 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/china/PublicChinaTreasury.tsx
function PublicChinaTreasury({ interest, onlyInterest = false } = {}) {
	let v;
	try {
		v = readChinaTreasury();
	} catch {
		v = null;
	}
	const defaults = CHINA_TREASURY_DEFAULT_TENORS;
	const rows = v?.rows.filter((row) => onlyInterest ? interest?.ids.includes(row.id) : defaults.includes(row.tenor)) ?? [];
	const [detailId, setDetailId] = (0, import_react$12.useState)(null), opener = (0, import_react$12.useRef)(null), panelId = (0, import_react$12.useId)();
	const selected = rows.find((row) => row.id === detailId);
	(0, import_react$12.useEffect)(() => {
		if (detailId && !rows.some((row) => row.id === detailId)) setDetailId(null);
	}, [detailId, rows]);
	const closeDetail = () => {
		setDetailId(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!v) return onlyInterest ? null : /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("p", {
		role: "alert",
		children: "중국 국채 자료 확인 필요 · 대체값 없음"
	});
	if (!rows.length) return null;
	const countryDetails = /* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)(import_jsx_runtime$13.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("p", { children: "CCDC의 ChinaBond Government Bond Yield Curve입니다. 역내 위안화 국채의 만기수익률 곡선으로 표본은 이표국채·할인국채입니다. 은행채 AAA·기업 단기어음 CP 곡선, 현물금리·선도금리 또는 개별 국채 체결가격이 아닙니다. 단위 연 %입니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("p", { children: [
			"공식 공개 페이지의 직접 HTML 응답을 보관하고 정부국채 행만 확인했습니다. 기준일 ",
			v.asOf,
			", 원문 응답 완료 수신시각은 ",
			v.receivedAt,
			"입니다. 수신시각은 금리 기준일·공표시각과 별개이며 공표시각은 미확인입니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("p", { children: "한 기준일의 실제 8만기 중 기본 목록은 1·3·5·10·30년입니다. 비교일과 일별 이력이 없어 등락·미니추이를 만들지 않습니다. 원천의 거래일별 갱신 안내와 앱의 자동 수신은 다르며 현재는 고정 보관본입니다. 날짜가 없는 자료를 오늘 시세로 표시하지 않습니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("a", {
			href: v.sourceUrl,
			target: "_blank",
			rel: "noreferrer",
			children: "CCDC 국채 원문"
		}) })
	] });
	const countryHelp = /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "중국 국채",
		brief: "중국 역내 위안화 국채의 만기별 참고금리입니다.",
		asOf: v.asOf,
		receivedAt: v.receivedAt,
		sourceUrl: v.sourceUrl,
		summary: [
			"역내 위안화 국채 · 만기수익률 곡선",
			`기준 ${v.asOf}`,
			"CCDC 직접 HTML 보관본 · 자동 갱신 없음"
		],
		children: countryDetails
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("section", {
		className: "public-treasury-curve public-china-treasury",
		"aria-label": "중국 국채",
		"data-china-treasury-asof": v.asOf,
		children: [
			!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("span", {
					"aria-hidden": "true",
					children: "🇨🇳"
				}), " 중국 국채"] }), countryHelp]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("dl", {
				className: "public-treasury-curve-list",
				children: rows.map((row, rowIndex) => {
					const points = [{
						date: v.asOf,
						value: row.value
					}], averageWindows = treasuryAverageWindows(points, v.asOf);
					return /* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("div", {
						"data-china-treasury-tenor": row.tenor,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("button", {
								type: "button",
								className: "treasury-detail-open",
								"aria-label": `${row.label} 상세 추이`,
								"aria-expanded": detailId === row.id,
								"aria-controls": detailId === row.id ? panelId : void 0,
								onClick: (event) => {
									opener.current = event.currentTarget;
									setDetailId(row.id);
								},
								children: row.label
							}), /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)(MarketAverageHelp, {
								label: row.label,
								windows: averageWindows,
								kind: "yield",
								itemHelp: {
									brief: "중국 역내 위안화 국채의 만기별 참고금리입니다.",
									asOf: v.asOf,
									receivedAt: v.receivedAt,
									sourceUrl: v.sourceUrl
								},
								children: onlyInterest && rowIndex === 0 && countryDetails
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("dd", {
								className: "treasury-curve-trend",
								"data-direction": "unknown",
								children: /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("span", {
									"aria-description": "한 기준일 자료만 제공 · 일별 추이 미제공",
									"aria-label": `${row.label} 일별 추이 미제공`,
									children: "—"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)(TreasuryAverages, {
								points,
								asOf: v.asOf,
								label: row.label,
								windows: averageWindows,
								showHelp: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("dd", {
								className: interest ? "treasury-curve-quote" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$13.jsxs)("span", {
										className: "treasury-curve-value",
										"aria-label": `${v.asOf} · CCDC 역내 위안화 국채 만기수익률곡선 · 연 %`,
										children: [row.value, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("span", {
										className: "treasury-curve-change",
										"data-direction": "unknown",
										"aria-description": "직전 비교일 자료가 없어 변동 미확인",
										children: "변동 미확인"
									}),
									interest && /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)("button", {
										type: "button",
										className: "treasury-curve-interest",
										"aria-pressed": interest.ids.includes(row.id),
										"aria-label": `${row.label} 관심 ${interest.ids.includes(row.id) ? "해제" : "추가"}`,
										onClick: () => interest.onToggle(row.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)(AppIcon, {
											icon: Heart,
											size: 18
										})
									})
								]
							})
						]
					}, row.id);
				})
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime$13.jsx)(TreasuryHistoryDetail, {
				id: panelId,
				label: selected.label,
				points: [{
					date: v.asOf,
					value: selected.value
				}],
				asOf: v.asOf,
				receivedAt: v.receivedAt,
				sourceUrl: v.sourceUrl,
				sourceLabel: "CCDC 국채 원문",
				description: "CCDC 중국 역내 위안화 국채 만기수익률곡선(연 %)의 한 기준일 값입니다. 개별 체결가격·일별 이력이 아닙니다. 비교일·공표시각은 미확인입니다. 수신시각은 보관한 직접 HTML 원문 응답의 완료 시각이며 금리 기준일과 별개입니다.",
				onClose: closeDetail
			}, selected.id)
		]
	});
}
var import_react$12, import_jsx_runtime$13;
function init_PublicChinaTreasury() {
	return (init_PublicChinaTreasury = __esmMin((() => {
		import_react$12 = require_react();
		init_TreasuryHistoryDetail();
		init_TreasuryAverages();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_chinabond_government();
		init_treasury_curve();
		import_jsx_runtime$13 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-treasury/PublicTreasuryCountries.tsx
/** Presentation scope only: no new feed, storage key, watchlist owner or country migration.
* Existing France/China observations remain available and saved interests ignore this scope.
*/
function PublicTreasuryCountries({ interest, onlyInterest, renderUnitedStates }) {
	const [scope, setScope] = (0, import_react$11.useState)("major");
	return /* @__PURE__ */ (0, import_jsx_runtime$12.jsxs)(import_jsx_runtime$12.Fragment, { children: [
		!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime$12.jsxs)("div", {
			className: "market-page-filters public-treasury-country-scope",
			role: "group",
			"aria-label": "채권 국가 범위",
			children: [/* @__PURE__ */ (0, import_jsx_runtime$12.jsx)("button", {
				type: "button",
				"aria-pressed": scope === "major",
				"aria-description": "미국·한국·일본",
				onClick: () => setScope("major"),
				children: "주요국"
			}), /* @__PURE__ */ (0, import_jsx_runtime$12.jsx)("button", {
				type: "button",
				"aria-pressed": scope === "available",
				"aria-description": "미국·한국·일본·프랑스·중국의 현재 보유자료",
				onClick: () => setScope("available"),
				children: "보유자료 전체"
			})]
		}),
		(!onlyInterest || TREASURY_INTEREST_IDS.some((id) => interest.ids.includes(id))) && renderUnitedStates(),
		/* @__PURE__ */ (0, import_jsx_runtime$12.jsx)(PublicKoreaTreasury, {
			interest,
			onlyInterest
		}),
		/* @__PURE__ */ (0, import_jsx_runtime$12.jsx)(PublicJapanTreasury, {
			interest,
			onlyInterest
		}),
		(onlyInterest || scope === "available") && /* @__PURE__ */ (0, import_jsx_runtime$12.jsxs)(import_jsx_runtime$12.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$12.jsx)(PublicFranceTreasury, {
			interest,
			onlyInterest
		}), /* @__PURE__ */ (0, import_jsx_runtime$12.jsx)(PublicChinaTreasury, {
			interest,
			onlyInterest
		})] })
	] });
}
var import_react$11, import_jsx_runtime$12;
function init_PublicTreasuryCountries() {
	return (init_PublicTreasuryCountries = __esmMin((() => {
		import_react$11 = require_react();
		init_PublicTreasuryCurve();
		init_PublicKoreaTreasury();
		init_PublicJapanTreasury();
		init_PublicFranceTreasury();
		init_PublicChinaTreasury();
		import_jsx_runtime$12 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/search/stockSearchCatalog.json
var stockSearchCatalog_default;
function init_stockSearchCatalog() {
	return (init_stockSearchCatalog = __esmMin((() => {
		stockSearchCatalog_default = [
			{
				"id": "KRX:005930",
				"name": "삼성전자",
				"ticker": "005930",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["005930.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:000660",
				"name": "SK하이닉스",
				"ticker": "000660",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["000660.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:373220",
				"name": "LG에너지솔루션",
				"ticker": "373220",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["373220.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:207940",
				"name": "삼성바이오로직스",
				"ticker": "207940",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["207940.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:005380",
				"name": "현대자동차",
				"ticker": "005380",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["005380.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:000270",
				"name": "기아",
				"ticker": "000270",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["000270.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:068270",
				"name": "셀트리온",
				"ticker": "068270",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["068270.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:105560",
				"name": "KB금융",
				"ticker": "105560",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["105560.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:055550",
				"name": "신한지주",
				"ticker": "055550",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["055550.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:005490",
				"name": "POSCO홀딩스",
				"ticker": "005490",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["005490.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:035420",
				"name": "NAVER",
				"ticker": "035420",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["035420.KS", "네이버"],
				"venue": "KS"
			},
			{
				"id": "KRX:035720",
				"name": "카카오",
				"ticker": "035720",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["035720.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:051910",
				"name": "LG화학",
				"ticker": "051910",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["051910.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:006400",
				"name": "삼성SDI",
				"ticker": "006400",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["006400.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:012330",
				"name": "현대모비스",
				"ticker": "012330",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["012330.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:028260",
				"name": "삼성물산",
				"ticker": "028260",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["028260.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:086790",
				"name": "하나금융지주",
				"ticker": "086790",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["086790.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:316140",
				"name": "우리금융지주",
				"ticker": "316140",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["316140.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:066570",
				"name": "LG전자",
				"ticker": "066570",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["066570.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:032830",
				"name": "삼성생명",
				"ticker": "032830",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["032830.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:096770",
				"name": "SK이노베이션",
				"ticker": "096770",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["096770.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:017670",
				"name": "SK텔레콤",
				"ticker": "017670",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["017670.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:030200",
				"name": "KT",
				"ticker": "030200",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["030200.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:003550",
				"name": "LG",
				"ticker": "003550",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["003550.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:015760",
				"name": "한국전력",
				"ticker": "015760",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["015760.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:003670",
				"name": "포스코퓨처엠",
				"ticker": "003670",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["003670.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:247540",
				"name": "에코프로비엠",
				"ticker": "247540",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["247540.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:086520",
				"name": "에코프로",
				"ticker": "086520",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["086520.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:034020",
				"name": "두산에너빌리티",
				"ticker": "034020",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["034020.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:012450",
				"name": "한화에어로스페이스",
				"ticker": "012450",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["012450.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:042660",
				"name": "한화오션",
				"ticker": "042660",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["042660.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:329180",
				"name": "HD현대중공업",
				"ticker": "329180",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["329180.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:009540",
				"name": "HD한국조선해양",
				"ticker": "009540",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["009540.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:259960",
				"name": "크래프톤",
				"ticker": "259960",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["259960.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:323410",
				"name": "카카오뱅크",
				"ticker": "323410",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["323410.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:377300",
				"name": "카카오페이",
				"ticker": "377300",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["377300.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:034730",
				"name": "SK",
				"ticker": "034730",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["034730.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:004170",
				"name": "신세계",
				"ticker": "004170",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["004170.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:139480",
				"name": "이마트",
				"ticker": "139480",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["139480.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:031430",
				"name": "신세계인터내셔날",
				"ticker": "031430",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["031430.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:097950",
				"name": "CJ제일제당",
				"ticker": "097950",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["097950.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:090430",
				"name": "아모레퍼시픽",
				"ticker": "090430",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["090430.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:023530",
				"name": "롯데쇼핑",
				"ticker": "023530",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["023530.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:008770",
				"name": "호텔신라",
				"ticker": "008770",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["008770.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:282330",
				"name": "BGF리테일",
				"ticker": "282330",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["282330.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:007070",
				"name": "GS리테일",
				"ticker": "007070",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["007070.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:078930",
				"name": "GS",
				"ticker": "078930",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["078930.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:161390",
				"name": "한국타이어앤테크놀로지",
				"ticker": "161390",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["161390.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:018880",
				"name": "한온시스템",
				"ticker": "018880",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["018880.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:003490",
				"name": "대한항공",
				"ticker": "003490",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["003490.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:011200",
				"name": "HMM",
				"ticker": "011200",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["011200.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:010130",
				"name": "고려아연",
				"ticker": "010130",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["010130.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:010060",
				"name": "OCI",
				"ticker": "010060",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["010060.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:010950",
				"name": "S오일",
				"ticker": "010950",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["010950.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:009830",
				"name": "한화솔루션",
				"ticker": "009830",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["009830.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:241560",
				"name": "두산밥캣",
				"ticker": "241560",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["241560.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:000720",
				"name": "현대건설",
				"ticker": "000720",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["000720.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:006360",
				"name": "GS건설",
				"ticker": "006360",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["006360.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:028050",
				"name": "삼성엔지니어링",
				"ticker": "028050",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["028050.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:066970",
				"name": "엘앤에프",
				"ticker": "066970",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["066970.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:028300",
				"name": "HLB",
				"ticker": "028300",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["028300.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:196170",
				"name": "알테오젠",
				"ticker": "196170",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["196170.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:141080",
				"name": "리가켐바이오",
				"ticker": "141080",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["141080.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:277810",
				"name": "레인보우로보틱스",
				"ticker": "277810",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["277810.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:041510",
				"name": "에스엠",
				"ticker": "041510",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["041510.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:035900",
				"name": "JYP",
				"ticker": "035900",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["035900.KQ"],
				"venue": "KQ"
			},
			{
				"id": "KRX:352820",
				"name": "하이브",
				"ticker": "352820",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["352820.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:035760",
				"name": "CJ ENM",
				"ticker": "035760",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["035760.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:133690",
				"name": "TIGER 미국나스닥100",
				"ticker": "133690",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["133690.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:360750",
				"name": "TIGER 미국S&P500",
				"ticker": "360750",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["360750.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:381180",
				"name": "TIGER 미국필라델피아반도체나스닥",
				"ticker": "381180",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["381180.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:371460",
				"name": "TIGER 차이나전기차SOLACTIVE",
				"ticker": "371460",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["371460.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:305540",
				"name": "TIGER 2차전지테마",
				"ticker": "305540",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["305540.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:102110",
				"name": "TIGER 200",
				"ticker": "102110",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["102110.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:381170",
				"name": "TIGER 미국테크TOP10 INDXX",
				"ticker": "381170",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["381170.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:091220",
				"name": "TIGER 은행",
				"ticker": "091220",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["091220.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:069500",
				"name": "KODEX 200",
				"ticker": "069500",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["069500.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:229200",
				"name": "KODEX 코스닥150",
				"ticker": "229200",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["229200.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:102780",
				"name": "KODEX 삼성그룹",
				"ticker": "102780",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["102780.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:379810",
				"name": "KODEX 미국나스닥100TR",
				"ticker": "379810",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["379810.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:379800",
				"name": "KODEX 미국S&P500TR",
				"ticker": "379800",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["379800.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:305720",
				"name": "KODEX 2차전지산업",
				"ticker": "305720",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["305720.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:091160",
				"name": "KODEX 반도체",
				"ticker": "091160",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["091160.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:114800",
				"name": "KODEX 인버스",
				"ticker": "114800",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["114800.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:122630",
				"name": "KODEX 레버리지",
				"ticker": "122630",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["122630.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:117680",
				"name": "KODEX 철강",
				"ticker": "117680",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["117680.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:367380",
				"name": "ACE 미국나스닥100",
				"ticker": "367380",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["367380.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:360200",
				"name": "ACE 미국S&P500",
				"ticker": "360200",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["360200.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:161510",
				"name": "ARIRANG 고배당주",
				"ticker": "161510",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["161510.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:368590",
				"name": "KBSTAR 미국나스닥100",
				"ticker": "368590",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["368590.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:446720",
				"name": "SOL 미국배당다우존스",
				"ticker": "446720",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["446720.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:394280",
				"name": "SOL 미국나스닥100",
				"ticker": "394280",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["394280.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:368680",
				"name": "RISE 미국나스닥100",
				"ticker": "368680",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["368680.KS"],
				"venue": "KS"
			},
			{
				"id": "KRX:466940",
				"name": "HANARO 글로벌반도체TOP10",
				"ticker": "466940",
				"market": "KRX",
				"currency": "KRW",
				"aliases": ["466940.KS"],
				"venue": "KS"
			},
			{
				"id": "US:AAPL",
				"name": "애플",
				"ticker": "AAPL",
				"market": "US",
				"currency": "USD",
				"aliases": ["Apple", "아이폰"],
				"venue": "US"
			},
			{
				"id": "US:MSFT",
				"name": "마이크로소프트",
				"ticker": "MSFT",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Microsoft",
					"MS",
					"엠에스"
				],
				"venue": "US"
			},
			{
				"id": "US:GOOGL",
				"name": "구글",
				"ticker": "GOOGL",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Google",
					"Alphabet",
					"알파벳",
					"유튜브"
				],
				"venue": "US"
			},
			{
				"id": "US:AMZN",
				"name": "아마존",
				"ticker": "AMZN",
				"market": "US",
				"currency": "USD",
				"aliases": ["Amazon"],
				"venue": "US"
			},
			{
				"id": "US:META",
				"name": "메타",
				"ticker": "META",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Meta",
					"Facebook",
					"페이스북",
					"인스타그램"
				],
				"venue": "US"
			},
			{
				"id": "US:NVDA",
				"name": "엔비디아",
				"ticker": "NVDA",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Nvidia",
					"엔디비아",
					"앤비디아"
				],
				"venue": "US"
			},
			{
				"id": "US:TSLA",
				"name": "테슬라",
				"ticker": "TSLA",
				"market": "US",
				"currency": "USD",
				"aliases": ["Tesla"],
				"venue": "US"
			},
			{
				"id": "US:AMD",
				"name": "AMD",
				"ticker": "AMD",
				"market": "US",
				"currency": "USD",
				"aliases": ["에이엠디", "어드밴스드마이크로"],
				"venue": "US"
			},
			{
				"id": "US:INTC",
				"name": "인텔",
				"ticker": "INTC",
				"market": "US",
				"currency": "USD",
				"aliases": ["Intel"],
				"venue": "US"
			},
			{
				"id": "US:AVGO",
				"name": "브로드컴",
				"ticker": "AVGO",
				"market": "US",
				"currency": "USD",
				"aliases": ["Broadcom"],
				"venue": "US"
			},
			{
				"id": "US:QCOM",
				"name": "퀄컴",
				"ticker": "QCOM",
				"market": "US",
				"currency": "USD",
				"aliases": ["Qualcomm"],
				"venue": "US"
			},
			{
				"id": "US:TSM",
				"name": "TSMC",
				"ticker": "TSM",
				"market": "US",
				"currency": "USD",
				"aliases": ["대만반도체", "티에스엠씨"],
				"venue": "US"
			},
			{
				"id": "US:MU",
				"name": "마이크론",
				"ticker": "MU",
				"market": "US",
				"currency": "USD",
				"aliases": ["Micron"],
				"venue": "US"
			},
			{
				"id": "US:ASML",
				"name": "ASML",
				"ticker": "ASML",
				"market": "US",
				"currency": "USD",
				"aliases": ["에이에스엠엘", "아스엠엘"],
				"venue": "US"
			},
			{
				"id": "US:ARM",
				"name": "ARM",
				"ticker": "ARM",
				"market": "US",
				"currency": "USD",
				"aliases": ["암홀딩스", "아암"],
				"venue": "US"
			},
			{
				"id": "US:XOM",
				"name": "엑슨모빌",
				"ticker": "XOM",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Exxon",
					"ExxonMobil",
					"엑손모빌",
					"엑슨"
				],
				"venue": "US"
			},
			{
				"id": "US:CVX",
				"name": "셰브론",
				"ticker": "CVX",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Chevron",
					"세브론",
					"쉐브론",
					"셰부론"
				],
				"venue": "US"
			},
			{
				"id": "US:COP",
				"name": "코노코필립스",
				"ticker": "COP",
				"market": "US",
				"currency": "USD",
				"aliases": ["ConocoPhillips"],
				"venue": "US"
			},
			{
				"id": "US:SLB",
				"name": "슐룸버거",
				"ticker": "SLB",
				"market": "US",
				"currency": "USD",
				"aliases": ["Schlumberger", "SLB"],
				"venue": "US"
			},
			{
				"id": "US:OXY",
				"name": "옥시덴탈",
				"ticker": "OXY",
				"market": "US",
				"currency": "USD",
				"aliases": ["Occidental"],
				"venue": "US"
			},
			{
				"id": "US:JPM",
				"name": "JP모건",
				"ticker": "JPM",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"JPMorgan",
					"JP Morgan",
					"제이피모건"
				],
				"venue": "US"
			},
			{
				"id": "US:BAC",
				"name": "뱅크오브아메리카",
				"ticker": "BAC",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Bank of America",
					"BOA",
					"BofA"
				],
				"venue": "US"
			},
			{
				"id": "US:GS",
				"name": "골드만삭스",
				"ticker": "GS",
				"market": "US",
				"currency": "USD",
				"aliases": ["Goldman Sachs", "골드먼삭스"],
				"venue": "US"
			},
			{
				"id": "US:MS",
				"name": "모건스탠리",
				"ticker": "MS",
				"market": "US",
				"currency": "USD",
				"aliases": ["Morgan Stanley"],
				"venue": "US"
			},
			{
				"id": "US:WFC",
				"name": "웰스파고",
				"ticker": "WFC",
				"market": "US",
				"currency": "USD",
				"aliases": ["Wells Fargo"],
				"venue": "US"
			},
			{
				"id": "US:V",
				"name": "비자",
				"ticker": "V",
				"market": "US",
				"currency": "USD",
				"aliases": ["Visa"],
				"venue": "US"
			},
			{
				"id": "US:MA",
				"name": "마스터카드",
				"ticker": "MA",
				"market": "US",
				"currency": "USD",
				"aliases": ["Mastercard"],
				"venue": "US"
			},
			{
				"id": "US:BRK-B",
				"name": "버크셔해서웨이",
				"ticker": "BRK-B",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Berkshire Hathaway",
					"버크셔",
					"워런버핏"
				],
				"venue": "US"
			},
			{
				"id": "US:JNJ",
				"name": "존슨앤드존슨",
				"ticker": "JNJ",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Johnson",
					"J&J",
					"존슨앤존슨",
					"존앤존"
				],
				"venue": "US"
			},
			{
				"id": "US:UNH",
				"name": "유나이티드헬스",
				"ticker": "UNH",
				"market": "US",
				"currency": "USD",
				"aliases": ["UnitedHealth"],
				"venue": "US"
			},
			{
				"id": "US:PFE",
				"name": "화이자",
				"ticker": "PFE",
				"market": "US",
				"currency": "USD",
				"aliases": ["Pfizer"],
				"venue": "US"
			},
			{
				"id": "US:MRK",
				"name": "머크",
				"ticker": "MRK",
				"market": "US",
				"currency": "USD",
				"aliases": ["Merck"],
				"venue": "US"
			},
			{
				"id": "US:ABBV",
				"name": "애브비",
				"ticker": "ABBV",
				"market": "US",
				"currency": "USD",
				"aliases": ["AbbVie"],
				"venue": "US"
			},
			{
				"id": "US:LLY",
				"name": "일라이릴리",
				"ticker": "LLY",
				"market": "US",
				"currency": "USD",
				"aliases": ["Eli Lilly", "릴리"],
				"venue": "US"
			},
			{
				"id": "US:NVO",
				"name": "노보노디스크",
				"ticker": "NVO",
				"market": "US",
				"currency": "USD",
				"aliases": ["Novo Nordisk", "노보"],
				"venue": "US"
			},
			{
				"id": "US:KO",
				"name": "코카콜라",
				"ticker": "KO",
				"market": "US",
				"currency": "USD",
				"aliases": ["Coca-Cola", "코크"],
				"venue": "US"
			},
			{
				"id": "US:PEP",
				"name": "펩시",
				"ticker": "PEP",
				"market": "US",
				"currency": "USD",
				"aliases": ["PepsiCo", "펩시코"],
				"venue": "US"
			},
			{
				"id": "US:PG",
				"name": "P&G",
				"ticker": "PG",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Procter",
					"프록터앤갬블",
					"피앤지"
				],
				"venue": "US"
			},
			{
				"id": "US:COST",
				"name": "코스트코",
				"ticker": "COST",
				"market": "US",
				"currency": "USD",
				"aliases": ["Costco"],
				"venue": "US"
			},
			{
				"id": "US:WMT",
				"name": "월마트",
				"ticker": "WMT",
				"market": "US",
				"currency": "USD",
				"aliases": ["Walmart"],
				"venue": "US"
			},
			{
				"id": "US:NKE",
				"name": "나이키",
				"ticker": "NKE",
				"market": "US",
				"currency": "USD",
				"aliases": ["Nike"],
				"venue": "US"
			},
			{
				"id": "US:MCD",
				"name": "맥도날드",
				"ticker": "MCD",
				"market": "US",
				"currency": "USD",
				"aliases": ["McDonald's", "맥도날드"],
				"venue": "US"
			},
			{
				"id": "US:SBUX",
				"name": "스타벅스",
				"ticker": "SBUX",
				"market": "US",
				"currency": "USD",
				"aliases": ["Starbucks"],
				"venue": "US"
			},
			{
				"id": "US:DIS",
				"name": "디즈니",
				"ticker": "DIS",
				"market": "US",
				"currency": "USD",
				"aliases": ["Disney", "월트디즈니"],
				"venue": "US"
			},
			{
				"id": "US:NFLX",
				"name": "넷플릭스",
				"ticker": "NFLX",
				"market": "US",
				"currency": "USD",
				"aliases": ["Netflix"],
				"venue": "US"
			},
			{
				"id": "US:CMCSA",
				"name": "컴캐스트",
				"ticker": "CMCSA",
				"market": "US",
				"currency": "USD",
				"aliases": ["Comcast"],
				"venue": "US"
			},
			{
				"id": "US:T",
				"name": "AT&T",
				"ticker": "T",
				"market": "US",
				"currency": "USD",
				"aliases": ["에이티앤티"],
				"venue": "US"
			},
			{
				"id": "US:VZ",
				"name": "버라이즌",
				"ticker": "VZ",
				"market": "US",
				"currency": "USD",
				"aliases": ["Verizon"],
				"venue": "US"
			},
			{
				"id": "US:SPOT",
				"name": "스포티파이",
				"ticker": "SPOT",
				"market": "US",
				"currency": "USD",
				"aliases": ["Spotify"],
				"venue": "US"
			},
			{
				"id": "US:CRM",
				"name": "세일즈포스",
				"ticker": "CRM",
				"market": "US",
				"currency": "USD",
				"aliases": ["Salesforce"],
				"venue": "US"
			},
			{
				"id": "US:ORCL",
				"name": "오라클",
				"ticker": "ORCL",
				"market": "US",
				"currency": "USD",
				"aliases": ["Oracle"],
				"venue": "US"
			},
			{
				"id": "US:ADBE",
				"name": "어도비",
				"ticker": "ADBE",
				"market": "US",
				"currency": "USD",
				"aliases": ["Adobe"],
				"venue": "US"
			},
			{
				"id": "US:NOW",
				"name": "서비스나우",
				"ticker": "NOW",
				"market": "US",
				"currency": "USD",
				"aliases": ["ServiceNow"],
				"venue": "US"
			},
			{
				"id": "US:SNOW",
				"name": "스노우플레이크",
				"ticker": "SNOW",
				"market": "US",
				"currency": "USD",
				"aliases": ["Snowflake"],
				"venue": "US"
			},
			{
				"id": "US:PLTR",
				"name": "팔란티어",
				"ticker": "PLTR",
				"market": "US",
				"currency": "USD",
				"aliases": ["Palantir"],
				"venue": "US"
			},
			{
				"id": "US:UBER",
				"name": "우버",
				"ticker": "UBER",
				"market": "US",
				"currency": "USD",
				"aliases": ["Uber"],
				"venue": "US"
			},
			{
				"id": "US:SHOP",
				"name": "쇼피파이",
				"ticker": "SHOP",
				"market": "US",
				"currency": "USD",
				"aliases": ["Shopify", "쇼피"],
				"venue": "US"
			},
			{
				"id": "US:SQ",
				"name": "블록",
				"ticker": "SQ",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Block",
					"Square",
					"스퀘어"
				],
				"venue": "US"
			},
			{
				"id": "US:PYPL",
				"name": "페이팔",
				"ticker": "PYPL",
				"market": "US",
				"currency": "USD",
				"aliases": ["PayPal"],
				"venue": "US"
			},
			{
				"id": "US:COIN",
				"name": "코인베이스",
				"ticker": "COIN",
				"market": "US",
				"currency": "USD",
				"aliases": ["Coinbase"],
				"venue": "US"
			},
			{
				"id": "US:TM",
				"name": "토요타",
				"ticker": "TM",
				"market": "US",
				"currency": "USD",
				"aliases": ["Toyota", "도요타"],
				"venue": "US"
			},
			{
				"id": "US:F",
				"name": "포드",
				"ticker": "F",
				"market": "US",
				"currency": "USD",
				"aliases": ["Ford"],
				"venue": "US"
			},
			{
				"id": "US:GM",
				"name": "GM",
				"ticker": "GM",
				"market": "US",
				"currency": "USD",
				"aliases": ["General Motors", "제너럴모터스"],
				"venue": "US"
			},
			{
				"id": "US:RIVN",
				"name": "리비안",
				"ticker": "RIVN",
				"market": "US",
				"currency": "USD",
				"aliases": ["Rivian"],
				"venue": "US"
			},
			{
				"id": "US:NIO",
				"name": "니오",
				"ticker": "NIO",
				"market": "US",
				"currency": "USD",
				"aliases": ["NIO", "니오"],
				"venue": "US"
			},
			{
				"id": "US:LI",
				"name": "리오토",
				"ticker": "LI",
				"market": "US",
				"currency": "USD",
				"aliases": ["Li Auto", "리오토"],
				"venue": "US"
			},
			{
				"id": "US:XPEV",
				"name": "샤오펑",
				"ticker": "XPEV",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"XPeng",
					"소붕",
					"샤오펑"
				],
				"venue": "US"
			},
			{
				"id": "US:BA",
				"name": "보잉",
				"ticker": "BA",
				"market": "US",
				"currency": "USD",
				"aliases": ["Boeing"],
				"venue": "US"
			},
			{
				"id": "US:LMT",
				"name": "록히드마틴",
				"ticker": "LMT",
				"market": "US",
				"currency": "USD",
				"aliases": ["Lockheed Martin", "록히드"],
				"venue": "US"
			},
			{
				"id": "US:RTX",
				"name": "RTX",
				"ticker": "RTX",
				"market": "US",
				"currency": "USD",
				"aliases": ["Raytheon", "레이시온"],
				"venue": "US"
			},
			{
				"id": "US:NOC",
				"name": "노스롭그루먼",
				"ticker": "NOC",
				"market": "US",
				"currency": "USD",
				"aliases": ["Northrop Grumman"],
				"venue": "US"
			},
			{
				"id": "US:GE",
				"name": "GE",
				"ticker": "GE",
				"market": "US",
				"currency": "USD",
				"aliases": ["General Electric", "제너럴일렉트릭"],
				"venue": "US"
			},
			{
				"id": "US:BX",
				"name": "블랙스톤",
				"ticker": "BX",
				"market": "US",
				"currency": "USD",
				"aliases": ["Blackstone"],
				"venue": "US"
			},
			{
				"id": "US:BLK",
				"name": "블랙록",
				"ticker": "BLK",
				"market": "US",
				"currency": "USD",
				"aliases": ["BlackRock"],
				"venue": "US"
			},
			{
				"id": "US:CAT",
				"name": "캐터필러",
				"ticker": "CAT",
				"market": "US",
				"currency": "USD",
				"aliases": ["Caterpillar"],
				"venue": "US"
			},
			{
				"id": "US:DE",
				"name": "디어",
				"ticker": "DE",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Deere",
					"존디어",
					"John Deere"
				],
				"venue": "US"
			},
			{
				"id": "US:MMM",
				"name": "3M",
				"ticker": "MMM",
				"market": "US",
				"currency": "USD",
				"aliases": ["쓰리엠"],
				"venue": "US"
			},
			{
				"id": "US:HON",
				"name": "하니웰",
				"ticker": "HON",
				"market": "US",
				"currency": "USD",
				"aliases": ["Honeywell"],
				"venue": "US"
			},
			{
				"id": "US:IBM",
				"name": "IBM",
				"ticker": "IBM",
				"market": "US",
				"currency": "USD",
				"aliases": ["아이비엠"],
				"venue": "US"
			},
			{
				"id": "US:BABA",
				"name": "알리바바",
				"ticker": "BABA",
				"market": "US",
				"currency": "USD",
				"aliases": ["Alibaba"],
				"venue": "US"
			},
			{
				"id": "US:PDD",
				"name": "핀둬둬",
				"ticker": "PDD",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"PDD",
					"Pinduoduo",
					"테무",
					"Temu"
				],
				"venue": "US"
			},
			{
				"id": "US:JD",
				"name": "징동",
				"ticker": "JD",
				"market": "US",
				"currency": "USD",
				"aliases": ["JD.com", "제이디닷컴"],
				"venue": "US"
			},
			{
				"id": "US:BIDU",
				"name": "바이두",
				"ticker": "BIDU",
				"market": "US",
				"currency": "USD",
				"aliases": ["Baidu"],
				"venue": "US"
			},
			{
				"id": "US:SE",
				"name": "씨",
				"ticker": "SE",
				"market": "US",
				"currency": "USD",
				"aliases": [
					"Sea Limited",
					"시리미티드",
					"쇼피"
				],
				"venue": "US"
			},
			{
				"id": "US:GRAB",
				"name": "그랩",
				"ticker": "GRAB",
				"market": "US",
				"currency": "USD",
				"aliases": ["Grab"],
				"venue": "US"
			}
		];
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/search/stockSearch.ts
/** Search-only normalization; never write this value into a financial identity. */
function stockSearchKey(input) {
	return input.normalize("NFKC").toLowerCase().replace(/\s+/gu, "");
}
function initials(text) {
	return stockSearchKey(Array.from(text.normalize("NFC"), (letter) => {
		const code = letter.codePointAt(0) - 44032;
		return code >= 0 && code <= 11171 ? initialLetters[Math.floor(code / 588)] : letter;
	}).join(""));
}
function oneEdit(left, right) {
	const a = Array.from(left), b = Array.from(right);
	if (a.length < 3 || b.length < 3 || Math.abs(a.length - b.length) > 1) return false;
	let i = 0, j = 0, edits = 0;
	while (i < a.length && j < b.length) {
		if (a[i] === b[j]) {
			i++;
			j++;
			continue;
		}
		if (++edits > 1) return false;
		if (a.length >= b.length) i++;
		if (b.length >= a.length) j++;
	}
	return edits + (i < a.length || j < b.length ? 1 : 0) <= 1;
}
/** Bounded local reference catalog, not an all-market/live-symbol or quote provider. */
function searchStocks(input) {
	if (input.length > 128) return [];
	const query = stockSearchKey(input).replace(/^\$/u, "").replace(/(?:주가|주식|차트|가격|stock|quote)$/u, "");
	if (!query) return [];
	const numeric = /^\d+$/u.test(query), initialOnly = /^[\u1100-\u1112]+$/u.test(query);
	return stocks.flatMap((stock, index) => {
		const ticker = stockSearchKey(stock.ticker), name = stockSearchKey(stock.name), aliases = stock.aliases.map(stockSearchKey);
		let score;
		if (ticker === query) score = 0;
		else if (numeric) {
			if (ticker.startsWith(query)) score = 3;
			else return [];
		} else if (name === query) score = 1;
		else if (aliases.includes(query)) score = 2;
		else if ([
			ticker,
			name,
			...aliases
		].some((value) => value.startsWith(query))) score = 3;
		else if ([
			ticker,
			name,
			...aliases
		].some((value) => value.includes(query))) score = 4;
		else if (initialOnly && initials(stock.name).includes(query)) score = 5;
		else if (!initialOnly && [name, ...aliases].some((value) => oneEdit(value, query))) score = 6;
		else return [];
		return [{
			stock,
			score,
			index
		}];
	}).sort((a, b) => a.score - b.score || a.index - b.index).slice(0, 8).map((row) => row.stock);
}
var stocks, initialLetters;
function init_stockSearch() {
	return (init_stockSearch = __esmMin((() => {
		init_stockSearchCatalog();
		stocks = Object.freeze(stockSearchCatalog_default.map((row) => Object.freeze({
			...row,
			aliases: Object.freeze([...row.aliases])
		})));
		initialLetters = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/search/stock-search.css
function init_stock_search() {
	return (init_stock_search = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/instrument/search/stock-search.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/search/StockSearchBox.tsx
function StockSearchResults({ rows, listId, activeIndex, onSelect, onActive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("div", {
		className: "stock-search-results",
		role: "listbox",
		id: listId,
		"aria-label": "종목 검색 결과",
		children: rows.map((stock, index) => /* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("button", {
			type: "button",
			role: "option",
			id: `${listId}-${index}`,
			"aria-selected": index === activeIndex,
			onMouseEnter: () => onActive(index),
			onClick: () => onSelect(stock),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("span", { children: stock.name }),
				/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("span", {
					className: "stock-search-ticker",
					children: stock.ticker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("small", { children: stock.market === "KRX" ? "국내" : "미국" })
			]
		}, stock.id))
	});
}
/** Identical local-only search in web and native frontend. No key, quote or account read. */
function StockSearch() {
	const id = (0, import_react$10.useId)(), input = (0, import_react$10.useRef)(null), closeButton = (0, import_react$10.useRef)(null), composing = (0, import_react$10.useRef)(false);
	const [query, setQuery] = (0, import_react$10.useState)(""), [open, setOpen] = (0, import_react$10.useState)(false), [activeIndex, setActive] = (0, import_react$10.useState)(0), [selected, setSelected] = (0, import_react$10.useState)(null);
	const rows = searchStocks(query), show = open && !!query.trim(), active = Math.min(activeIndex, Math.max(0, rows.length - 1));
	const choose = (stock) => {
		setSelected(stock);
		setOpen(false);
	};
	const close = () => {
		setSelected(null);
		input.current?.focus({ preventScroll: true });
	};
	(0, import_react$10.useLayoutEffect)(() => {
		if (selected) closeButton.current?.focus({ preventScroll: true });
	}, [selected]);
	return /* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("section", {
		className: "stock-search",
		"aria-label": "종목 찾기",
		children: [/* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("div", {
			className: "stock-search-control",
			onBlur: (event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("label", {
					htmlFor: `${id}-input`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)(Search, {
						size: 16,
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("span", {
						className: "stock-search-label",
						children: "종목 검색"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("input", {
					ref: input,
					id: `${id}-input`,
					type: "search",
					role: "combobox",
					"aria-autocomplete": "list",
					"aria-expanded": show,
					"aria-controls": show && rows.length ? `${id}-results` : void 0,
					"aria-activedescendant": show && rows.length ? `${id}-results-${active}` : void 0,
					autoComplete: "off",
					spellCheck: false,
					placeholder: "삼성, 엔비디아, NVDA",
					maxLength: 128,
					value: query,
					onFocus: () => setOpen(true),
					onChange: (event) => {
						setQuery(event.target.value);
						setActive(0);
						setOpen(true);
					},
					onCompositionStart: () => {
						composing.current = true;
					},
					onCompositionEnd: () => {
						composing.current = false;
					},
					onKeyDown: (event) => {
						if (event.defaultPrevented || composing.current || event.nativeEvent.isComposing || event.keyCode === 229) return;
						if (event.key === "Escape") {
							event.preventDefault();
							setOpen(false);
							return;
						}
						if (event.altKey || event.ctrlKey || event.metaKey || !show || !rows.length) return;
						if (event.key === "ArrowDown" || event.key === "ArrowUp") {
							event.preventDefault();
							setActive((active + (event.key === "ArrowDown" ? 1 : rows.length - 1)) % rows.length);
						} else if (event.key === "Enter") {
							event.preventDefault();
							choose(rows[active]);
						}
					}
				}),
				show && (rows.length ? /* @__PURE__ */ (0, import_jsx_runtime$11.jsx)(StockSearchResults, {
					rows,
					listId: `${id}-results`,
					activeIndex: active,
					onSelect: choose,
					onActive: setActive
				}) : /* @__PURE__ */ (0, import_jsx_runtime$11.jsx)("p", {
					className: "stock-search-empty",
					role: "status",
					children: "등록된 종목에서 찾지 못했어요. 이름이나 티커를 확인해 주세요."
				}))
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("section", {
			className: "stock-search-detail",
			"aria-label": `${selected.name} 종목 정보`,
			onKeyDown: (event) => {
				if (event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing && event.keyCode !== 229) {
					event.preventDefault();
					close();
				}
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime$11.jsxs)("button", {
				ref: closeButton,
				className: "stock-search-close",
				type: "button",
				onClick: close,
				"aria-label": "종목 정보 닫기",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$11.jsx)(X, {
					size: 16,
					"aria-hidden": "true"
				}), "닫기"]
			}), /* @__PURE__ */ (0, import_jsx_runtime$11.jsx)(InstrumentDetails, { instrument: selected }, selected.id)]
		})]
	});
}
var import_react$10, import_jsx_runtime$11;
function init_StockSearchBox() {
	return (init_StockSearchBox = __esmMin((() => {
		import_react$10 = require_react();
		init_search(), init_x();
		init_InstrumentDetails();
		init_stockSearch();
		init_stock_search();
		import_jsx_runtime$11 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/rateWindowAverage.ts
/** Rolling (calendar anniversary, latest source date], not a 90-day alias.
* No calendar/holiday classification is inferred from absent observations.
*/
function rateWindowAverage(input, pairId, period, displayDigits = 2) {
	const release = decodePublicReferenceRelease(input), pair = PUBLIC_REFERENCE_PAIRS.find((p) => p.id === pairId);
	if (!pair || !["7d", "3m"].includes(period)) throw new TypeError("참고환율 항목·기간 확인 필요");
	const end = release.daily.observations[0].date, t = Date.parse(end), date = new Date(t);
	const month = date.getUTCMonth() - 3;
	const last = new Date(Date.UTC(date.getUTCFullYear(), month + 1, 0)).getUTCDate();
	const start = period === "7d" ? iso(t - 6 * day$1) : iso(Date.UTC(date.getUTCFullYear(), month, Math.min(date.getUTCDate(), last)) + day$1);
	const all = release.history?.observations ?? release.daily.observations;
	const rows = all.filter((row) => row.date >= start && row.date <= end);
	const present = rows.filter((row) => (pair.base === "EUR" || row.rates[pair.base] !== void 0) && row.rates[pair.quote] !== void 0);
	const amount = pair.id === "jpykrw100" ? 1 : pair.amount;
	const result = {
		period,
		start,
		end,
		count: present.length,
		observedStart: present[0]?.date ?? null,
		observedEnd: present.at(-1)?.date ?? null,
		status: "insufficient",
		display: null,
		coverage: "unverified",
		unit: `${amount} ${pair.base}당 ${pair.quote}`
	};
	if (!release.history || all[0].date > start || !present.length || present.length !== rows.length) return result;
	let numerator = 0n, denominator = 1n;
	for (const row of present) {
		const [bn, bd] = fraction(pair.base === "EUR" ? "1" : row.rates[pair.base]);
		const [qn, qd] = fraction(row.rates[pair.quote]);
		const n = qn * bd * BigInt(amount), d = qd * bn;
		numerator = numerator * d + n * denominator;
		denominator *= d;
		const divisor = gcd(numerator, denominator);
		numerator /= divisor;
		denominator /= divisor;
	}
	denominator *= BigInt(present.length);
	const factor = 10n ** BigInt(displayDigits);
	const scaled = (numerator * factor * 2n + denominator) / (2n * denominator);
	const threshold = displayDigits === 0 ? "1" : `0.${"0".repeat(displayDigits - 1)}1`;
	const display = scaled === 0n ? `<${threshold}` : displayDigits === 0 ? formatDecimal(scaled.toString()) : formatDecimal(`${scaled / factor}.${(scaled % factor).toString().padStart(displayDigits, "0")}`);
	const plotValue = Number(numerator * 100000000n / denominator) / 1e8;
	return {
		...result,
		status: "observations",
		display,
		plotValue
	};
}
var day$1, iso, fraction, gcd;
function init_rateWindowAverage() {
	return (init_rateWindowAverage = __esmMin((() => {
		init_contract();
		day$1 = 864e5;
		iso = (date) => new Date(date).toISOString().slice(0, 10);
		fraction = (value) => {
			const [whole, tail = ""] = value.split(".");
			return [BigInt(whole + tail), 10n ** BigInt(tail.length)];
		};
		gcd = (a, b) => {
			while (b) [a, b] = [b, a % b];
			return a;
		};
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/public-reference-detail-layout.css
function init_public_reference_detail_layout() {
	return (init_public_reference_detail_layout = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/public-reference-detail-layout.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/PublicReferenceDetail.tsx
function Attribution({ release: r }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(WidgetMetricHelp, {
		label: "ECB 출처·이용조건",
		description: "자료 출처·관측 범위와 차트 소프트웨어 이용조건",
		floating: true,
		compact: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("div", {
			className: "market-source",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: "출처: European Central Bank (ECB) · 정보용 일별 참고환율 · 거래용 아님" }),
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: "StockPin 계산 참고율: 같은 날짜 EUR 기준 원천율로 계산합니다. 달러/원 = KRW/EUR ÷ USD/EUR. 다른 교차율도 같은 날짜의 원천율 비율이며 엔/원도 1엔당 원화로 표시합니다." }),
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("a", {
						href: r.daily.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: "ECB 무료 원본 · 일별"
					}),
					r.history && /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)(import_jsx_runtime$10.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("a", {
						href: r.history.sourceUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: ["ECB 무료 원본 · ", r.kind !== "ecb-public-reference-v1" ? "장기이력" : "90일"]
					})] }),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("a", {
						href: r.license.termsUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						children: "ECB 재사용 조건"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", { children: [
					"일별 원본 수신: ",
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("time", {
						dateTime: r.daily.observedAt,
						children: r.daily.observedAt
					}),
					r.history && /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)(import_jsx_runtime$10.Fragment, { children: [" · 과거 원본 수신: ", /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("time", {
						dateTime: r.history.observedAt,
						children: r.history.observedAt
					})] }),
					" · 수신시각은 자료 기준시각이 아닙니다. 원본은 날짜만 제공하며 정확한 발표시각·다음 갱신시각은 미제공입니다."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(ChartSoftwareNotices, {})
			]
		})
	});
}
function RateWindowAverages({ release, pairId }) {
	const digits = pairId === "jpykrw100" ? 4 : PUBLIC_REFERENCE_PAIRS.find((p) => p.id === pairId)?.quote === "KRW" ? 0 : 2;
	const windows = ["7d", "3m"].map((period) => rateWindowAverage(release, pairId, period, digits));
	return /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("section", {
		className: "reference-rate-averages",
		"aria-label": "기간별 참고율 평균",
		children: /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("dl", { children: windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("div", {
			"data-average-period": w.period,
			"data-average-status": w.status,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("span", { children: w.period === "7d" ? "1주 평균" : "3개월 평균" }), /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)(WidgetMetricHelp, {
					label: `${w.period === "7d" ? "1주" : "3개월"} 평균 관측 기간`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("time", {
								dateTime: w.observedStart ?? w.start,
								children: w.observedStart ?? w.start
							}),
							"–",
							/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("time", {
								dateTime: w.observedEnd ?? w.end,
								children: w.observedEnd ?? w.end
							}),
							" · ",
							w.count,
							"개 관측"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", { children: [w.period === "7d" ? "최근 7개 달력일" : "달력 기준 3개월", "에 확인한 관측값의 단순평균입니다. 없는 날짜는 보간하지 않습니다."] }),
						/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: "고시 일정·공식 휴일·누락 사유 미확인" })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("strong", { children: w.display ?? "자료 부족" }) }),
				w.status === "insufficient" && /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("dd", { children: release.history && release.history.observations[0].date > w.start ? release.kind === "ecb-public-reference-v1" ? "90일 원천으로 요청 범위를 채우지 못했습니다." : "보유 이력으로 요청 범위를 채우지 못했습니다." : "통화·기간 자료가 부족합니다." })
			]
		}, w.period)) })
	});
}
function PublicReferenceDetail({ release, pairId, onClose }) {
	const [period, setPeriod] = (0, import_react$9.useState)("90d"), dialog = (0, import_react$9.useRef)(null), id = (0, import_react$9.useId)(), closing = (0, import_react$9.useRef)(false);
	(0, import_react$9.useEffect)(() => {
		const node = dialog.current;
		if (node && !node.open) node.showModal();
		return () => {
			if (node?.open) node.close();
		};
	}, []);
	const close = () => {
		if (closing.current) return;
		closing.current = true;
		if (dialog.current?.open) dialog.current.close();
		onClose();
	};
	let r;
	try {
		r = decodePublicReferenceRelease(release);
	} catch {
		return /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", {
			role: "alert",
			children: "공개 참고환율 자료 확인 필요"
		});
	}
	const pair = PUBLIC_REFERENCE_PAIRS.find((p) => p.id === pairId);
	if (!pair) return /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", {
		role: "alert",
		children: "참고환율 항목 확인 필요"
	});
	const v = projectPublicReference(r, pairId, period), coverage = r.history?.observations ?? r.daily.observations;
	const digits = pairId === "jpykrw100" ? 4 : pair.quote === "KRW" ? 0 : 2;
	const unit = `${pair.quote}/${pairId === "jpykrw100" ? "1 JPY" : pair.base}`;
	const amount = v.points.length > 1 ? v.points.at(-1).value - v.points[0].value : null;
	const change = v.points.length > 1 && v.points[0].value > 0 ? (v.points.at(-1).value / v.points[0].value - 1) * 100 : null;
	return /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("dialog", {
		className: "reference-rate-details sp-chart-surface",
		ref: dialog,
		"aria-labelledby": id,
		onCancel: (e) => {
			e.preventDefault();
			close();
		},
		onClose: () => {
			if (!dialog.current?.open) close();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("h2", {
			id,
			children: pair.quote === "KRW" ? pair.label.replace("/원", "") : pair.label
		}), /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(CloseButton, {
			type: "button",
			autoFocus: true,
			onClick: close,
			label: "상세 닫기"
		})] }), /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("div", {
			className: "reference-detail-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("aside", { children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", {
				className: "reference-detail-change",
				children: [
					pair.base,
					" 1단위당 ",
					pair.quote,
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("strong", { children: v.value === null ? "미제공" : referenceCurrentValue(v.value, digits) })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(RateWindowAverages, {
				release: r,
				pairId
			})] }), /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("section", {
				className: "reference-detail-trend",
				"aria-label": "선택기간 추이",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("div", {
						className: "reference-rate-periods",
						role: "group",
						"aria-label": "환율 추이 기간",
						children: [
							["7d", "7일"],
							["30d", "30일"],
							["90d", "90일"],
							["1y", "1년"],
							["intraday", "일중"]
						].map(([p, label]) => /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("button", {
							type: "button",
							"aria-pressed": period === p,
							disabled: p === "1y" || p === "intraday" || !r.history,
							onClick: () => {
								if (r.history && p !== "1y" && p !== "intraday") setPeriod(p);
							},
							children: label
						}, p))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)(WidgetMetricHelp, {
						label: "원천 제공 범위",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", { children: [
							r.history ? r.kind !== "ecb-public-reference-v1" ? "선별 이력 실제 제공 범위" : "90일 원천 실제 제공 범위" : "일별 원천만 제공",
							" · ",
							coverage[0].date,
							"–",
							coverage.at(-1).date,
							" · ",
							coverage.length,
							"개 관측 · 1년·일중 미제공"
						] }), /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: "선택기간 변동률은 선택 범위의 첫 실제 관측값 대비 마지막 실제 관측값의 변화입니다. 전일 대비 변동률이 아닙니다." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", {
						className: "reference-detail-change",
						children: ["선택기간 변동액 ", /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("strong", { children: amount !== null && Number.isFinite(amount) ? `${signedReferenceChange(amount, digits === 4 ? 4 : 2)} ${unit}` : "변동액 미확인" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("p", {
						className: "reference-detail-change",
						children: ["선택기간 변동률 ", /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("strong", { children: change !== null && Number.isFinite(change) ? `${signedReferenceChange(change)}%` : "변동률 미확인" })]
					}),
					v.points.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(PublicReferenceLineChart, {
						allowDrawing: true,
						points: v.points,
						dates: referenceObservationDates(r),
						label: pair.label,
						digits,
						unit
					}) : /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: v.points.length === 0 ? "해당 통화 참고율 미제공" : "관측 1개 · 추이 미확인" }),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(WidgetMetricHelp, {
						label: "추이 읽는 법",
						children: /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("p", { children: "원천 관측값을 이은 선 · 관측 없는 날짜 값은 미제공 · 보간 없음. 가격 캔들이 아닌 일별 참고율입니다." })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(MarketNamedPanel, {
						className: "reference-detail-values",
						title: /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(import_jsx_runtime$10.Fragment, { children: "날짜별 계산 참고율" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("ul", { children: v.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)("time", {
							dateTime: p.date,
							children: p.date
						}), /* @__PURE__ */ (0, import_jsx_runtime$10.jsxs)("span", { children: [
							referenceCurrentValue(p.value, digits),
							" ",
							unit
						] })] }, p.date)) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$10.jsx)(Attribution, { release: r })
				]
			})]
		})]
	});
}
var import_react$9, import_jsx_runtime$10;
function init_PublicReferenceDetail() {
	return (init_PublicReferenceDetail = __esmMin((() => {
		init_chart_surface();
		init_MarketNamedPanel();
		import_react$9 = require_react();
		init_IconButton();
		init_WidgetMetricHelp();
		init_contract();
		init_PublicReferenceMarket();
		init_rateWindowAverage();
		init_public_reference_detail_layout();
		init_PublicReferenceLineChart();
		import_jsx_runtime$10 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/commodityWindowAverage.ts
/** Native-unit arithmetic on admitted rolling-series observations, not a fixed-contract return. */
function commodityWindowAverage(points, asOf, period, unit) {
	const empty = {
		period,
		unit,
		start: null,
		end: asOf,
		count: 0,
		observedStart: null,
		observedEnd: null,
		status: "insufficient",
		display: null
	};
	if (!asOf || !validDay(asOf) || !["3m", "7d"].includes(period)) return empty;
	const end = /* @__PURE__ */ new Date(asOf + "T00:00:00Z"), month = end.getUTCMonth() - 3, last = new Date(Date.UTC(end.getUTCFullYear(), month + 1, 0)).getUTCDate();
	const start = new Date(period === "7d" ? end.getTime() - 5184e5 : Date.UTC(end.getUTCFullYear(), month, Math.min(end.getUTCDate(), last)) + 864e5).toISOString().slice(0, 10);
	const base = {
		...empty,
		start
	};
	if (!points.length || points.length > 2e4 || points.some((p) => !validDay(p.date) || p.date > asOf || p.value !== null && (typeof p.value !== "string" || p.value.length > 48 || !/^-?(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(p.value)))) return base;
	const ordered = [...points].sort((a, b) => a.date.localeCompare(b.date));
	if (ordered.some((p, i) => i > 0 && p.date === ordered[i - 1].date)) return base;
	const rows = ordered.filter((p) => p.date >= start && p.date <= asOf), present = rows.filter((p) => p.value !== null);
	const result = {
		...base,
		count: present.length,
		observedStart: present[0]?.date ?? null,
		observedEnd: present.at(-1)?.date ?? null
	};
	if (ordered[0].date > start || ordered.at(-1).date !== asOf || present.length < 2 || present.length !== rows.length) return result;
	const digits = Math.max(...present.map((p) => p.value.split(".")[1]?.length ?? 0)), factor = 10n ** BigInt(digits);
	let sum = 0n;
	for (const { value } of present) {
		const negative = value.startsWith("-"), [whole, tail = ""] = (negative ? value.slice(1) : value).split(".");
		const n = BigInt(whole + tail) * 10n ** BigInt(digits - tail.length);
		sum += negative ? -n : n;
	}
	const denominator = factor * BigInt(present.length), rounded = ((sum < 0n ? -sum : sum) * 1000n * 2n + denominator) / (2n * denominator);
	const display = rounded === 0n && sum !== 0n ? sum < 0n ? ">-0.001" : "<0.001" : `${sum < 0n && rounded !== 0n ? "-" : ""}${rounded / 1000n}.${(rounded % 1000n).toString().padStart(3, "0")}`;
	return {
		...result,
		status: "observations",
		display,
		exactNumerator: sum.toString(),
		exactDenominator: denominator.toString()
	};
}
/** Floating point conversion is confined to the existing 96×32 plot coordinates. */
function commodityAverageLineY(window, points) {
	if (window.status !== "observations" || !window.exactNumerator || !window.exactDenominator) return null;
	const values = points.flatMap((p) => p.value === null ? [] : [Number(p.value)]);
	if (!values.length || values.some((v) => !Number.isFinite(v))) return null;
	const lo = Math.min(...values), hi = Math.max(...values), mean = Number(window.exactNumerator) / Number(window.exactDenominator);
	if (!Number.isFinite(mean)) return null;
	const y = 4 + (hi === lo ? .5 : (hi - mean) / (hi - lo)) * 24;
	return Number.isFinite(y) && y >= 4 && y <= 28 ? y : null;
}
var validDay;
function init_commodityWindowAverage() {
	return (init_commodityWindowAverage = __esmMin((() => {
		validDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s + "T00:00:00Z")) && (/* @__PURE__ */ new Date(s + "T00:00:00Z")).toISOString().slice(0, 10) === s;
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/CommodityAverages.tsx
function CommodityAverages({ windows, asOf, kind = "futures" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)("dd", {
		className: "commodity-row-averages",
		"aria-label": kind === "spot" ? "현물 관측평균" : "동일 근월시리즈 관측평균",
		children: [windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)("span", {
			"data-commodity-average-period": w.period,
			"data-average-status": w.status,
			children: [
				w.period === "3m" ? "3개월" : "1주일",
				" 평균 ",
				/* @__PURE__ */ (0, import_jsx_runtime$9.jsx)("span", { children: w.display === null ? "자료 부족" : `${w.display} ${w.unit}` })
			]
		}, w.period)), /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)("small", { children: ["이력 기준 ", asOf ?? "미확인"] })]
	});
}
function CommodityAverageExplanation({ windows, kind = "futures" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)(import_jsx_runtime$9.Fragment, { children: [windows.map((w) => /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)("p", { children: [
		w.period === "3m" ? "달력 3개월" : "최근 7달력일",
		" ",
		kind === "spot" ? "현물" : "근월 시리즈",
		" 관측 평균 ",
		w.display === null ? "자료 부족" : `${w.display} ${w.unit}`,
		" · 요청 ",
		w.start ?? "미확인",
		"–",
		w.end ?? "미확인",
		" · 실제 ",
		w.observedStart ?? "없음",
		"–",
		w.observedEnd ?? "없음",
		" · ",
		w.count,
		"개 관측."
	] }, w.period)), /* @__PURE__ */ (0, import_jsx_runtime$9.jsxs)("p", { children: ["이력 끝일을 기준으로 계산하며 별도 현재 시세를 추가하지 않습니다. 보유 기간이 짧거나 명시 결측이 있으면 평균·선을 만들지 않습니다. ", kind === "spot" ? "제공된 관측만 사용하며 중간 날짜를 보간하지 않습니다. 현물 원문의 관측평균이며 선물·월평균이나 실제 체결가·투자수익률이 아닙니다." : "관측 일정·공휴일 완전성, 과거 월물 교체·조정 방식은 미확인입니다. 현재 월물의 평균이나 고정계약 투자수익률이 아닙니다."] })] });
}
var import_jsx_runtime$9;
function init_CommodityAverages() {
	return (init_CommodityAverages = __esmMin((() => {
		import_jsx_runtime$9 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/commodity-history-detail.css
function init_commodity_history_detail() {
	return (init_commodity_history_detail = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-commodities/commodity-history-detail.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/CommodityHistoryDetail.tsx
/** Already admitted same-series history only; current quote is a separate observation. */
function commodityHistoryWindow(points, asOf, period) {
	const time = asOf && /^\d{4}-\d{2}-\d{2}$/.test(asOf) ? Date.parse(asOf + "T00:00:00Z") : NaN;
	const start = Number.isFinite(time) && period === "7d" ? (/* @__PURE__ */ new Date(time - 5184e5)).toISOString().slice(0, 10) : null;
	const rows = Number.isFinite(time) ? points.filter((point) => point.date <= asOf && (!start || point.date >= start)) : [];
	const chartPoints = rows.flatMap((point) => point.value === null ? [] : [{
		date: point.date,
		value: Number(point.value)
	}]);
	return {
		rows,
		dates: rows.map((point) => point.date),
		chartPoints,
		canChart: chartPoints.length > 0 && chartPoints.every((point) => Number.isFinite(point.value) && point.value > 0)
	};
}
function CommodityHistoryDetail({ id, row, onClose }) {
	const [period, setPeriod] = (0, import_react$8.useState)("all"), root = (0, import_react$8.useRef)(null);
	const window = (0, import_react$8.useMemo)(() => commodityHistoryWindow(row.points, row.historyAsOf, period), [
		row.points,
		row.historyAsOf,
		period
	]);
	(0, import_react$8.useEffect)(() => {
		root.current?.focus();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("section", {
		id,
		className: "commodity-history-detail",
		tabIndex: -1,
		ref: root,
		"aria-label": `${row.label} 상세 추이`,
		onKeyDown: (event) => {
			if (event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
				event.preventDefault();
				event.stopPropagation();
				onClose();
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("h3", { children: [row.label, " 상세 추이"] }), /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)(CloseButton, {
				type: "button",
				label: "원자재 상세 닫기",
				onClick: onClose
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("p", { children: [
				"근월 선물의 보관된 일별 시리즈 · 단위 ",
				row.unit,
				row.unit === "USc/BSH" ? " (미국 센트/부셸 · 달러 아님)" : "",
				". 월물 교체·조정 방식과 과거 시점별 월물은 미확인입니다. 고정계약 수익률·현물로 대체하지 않습니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("div", {
				className: "commodity-history-periods",
				role: "group",
				"aria-label": "원자재 보관자료 표시 기간",
				children: ["all", "7d"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("button", {
					type: "button",
					"aria-pressed": period === value,
					onClick: () => setPeriod(value),
					children: value === "all" ? "보관 전체" : "1주일"
				}, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("p", { children: [
				"실제 보관 범위 ",
				row.points[0]?.date ?? "미확인",
				"–",
				row.historyAsOf ?? "미확인",
				" · 선택 범위의 유효 관측 ",
				window.chartPoints.length,
				"개. 3개월 자료를 확보한 것이 아니며 없는 날짜는 채우지 않습니다."
			] }),
			window.canChart ? /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)(PublicReferenceLineChart, {
				points: window.chartPoints,
				dates: window.dates,
				label: row.label,
				digits: 2,
				allowDrawing: true,
				kind: "commodity",
				unit: row.unit
			}) : /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("p", {
				role: "status",
				children: window.chartPoints.length ? "0 이하 또는 비유한 값은 이 차트에서 지원하지 않습니다. 아래 원문 값을 확인하세요." : "이 기간의 가격 자료가 없습니다. 관측을 만들지 않습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("p", { children: [
				"별도 시세 ",
				row.quote ? `${row.quote.rawPrice} ${row.unit} · 기준 ${row.quote.asOf} · 현재 표시 월물 ${row.quote.month}` : "미연결",
				". 이 시세를 일별 이력 끝에 추가하지 않았습니다. 이력 수신 ",
				row.historyReceivedAt ?? "미확인",
				"은 가격 기준시각이 아닙니다. 실시간·자동 갱신 공급이 아닙니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("table", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("caption", { children: ["제공된 일별 원문 값 · ", row.unit] }),
				/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("th", {
					scope: "col",
					children: "기준일"
				}), /* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("th", {
					scope: "col",
					children: [
						"가격 (",
						row.unit,
						")"
					]
				})] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("tbody", { children: window.rows.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$8.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("th", {
					scope: "row",
					children: point.date
				}), /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("td", { children: point.value ?? "미제공" })] }, point.date)) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$8.jsx)("a", {
				href: row.sourceUrl,
				target: "_blank",
				rel: "noreferrer",
				children: "Npay 원문"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime$8.jsx)(ChartSoftwareNotices, {})
		]
	});
}
var import_react$8, import_jsx_runtime$8;
function init_CommodityHistoryDetail() {
	return (init_CommodityHistoryDetail = __esmMin((() => {
		import_react$8 = require_react();
		init_IconButton();
		init_PublicReferenceLineChart();
		init_commodity_history_detail();
		import_jsx_runtime$8 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/SpotCommodityHistoryDetail.tsx
/** Supplied spot observations only, never futures, monthly average or fabricated dates. */
function SpotCommodityHistoryDetail({ id, label, points, asOf, receivedAt, sourceUrl, assessment = false, onClose }) {
	const root = (0, import_react$7.useRef)(null), window = (0, import_react$7.useMemo)(() => commodityHistoryWindow(points, asOf, "all"), [points, asOf]);
	(0, import_react$7.useEffect)(() => {
		const target = root.current;
		if (!target) return;
		const heading = target.closest(".public-commodities")?.querySelector(":scope > header.public-reference-heading-title");
		const style = heading ? getComputedStyle(heading) : null, top = style ? Number.parseFloat(style.top) : NaN, height = heading?.getBoundingClientRect().height ?? 0;
		if (style?.position === "sticky" && Number.isFinite(top) && Number.isFinite(height) && height > 0) {
			target.style.scrollMarginBlockStart = `${Math.max(0, top + height)}px`;
			target.focus({ preventScroll: true });
			target.scrollIntoView({
				block: "start",
				inline: "nearest",
				behavior: "instant"
			});
		} else target.focus();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("section", {
		id,
		className: "commodity-history-detail",
		tabIndex: -1,
		ref: root,
		"aria-label": `${label} 상세 추이`,
		onKeyDown: (event) => {
			if (event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
				event.preventDefault();
				event.stopPropagation();
				onClose();
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("h3", { children: [label, " 상세 추이"] }), /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)(CloseButton, {
				type: "button",
				label: "원자재 상세 닫기",
				onClick: onClose
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("p", { children: [assessment ? "싱가포르 두바이 현물의 추정가격이며 실제 체결가가 아닙니다." : "Cushing, Oklahoma 인도 WTI 현물 FOB 가격입니다.", " 단위 USD/BBL (달러/배럴). 선물이나 월평균으로 대체하지 않습니다."] }),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("p", { children: [
				"제공된 실제 관측 ",
				window.chartPoints.length,
				"개만 표시합니다. 장기 이력이나 3개월·1주 평균을 산출한 것이 아닙니다. 중간 날짜와 관측을 만들지 않습니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("p", { children: [
				"기준일 ",
				/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("time", {
					dateTime: asOf,
					children: asOf
				}),
				" · 수신 ",
				receivedAt,
				". 수신시각은 가격 기준시각이 아닙니다. 실시간·자동 갱신 공급이 아니며 정확 공표시각·현재 대비 지연은 미확인입니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("a", {
				href: sourceUrl,
				target: "_blank",
				rel: "noreferrer",
				children: assessment ? "한국석유공사 오피넷 원문" : "FRED 원문"
			}) }),
			window.canChart ? /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)(PublicReferenceLineChart, {
				points: window.chartPoints,
				dates: window.dates,
				label,
				digits: 2,
				allowDrawing: true,
				kind: "commodity",
				unit: "USD/BBL"
			}) : /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("p", {
				role: "status",
				children: window.chartPoints.length ? "0 이하 또는 비유한 값은 이 차트에서 지원하지 않습니다. 아래 원문 값을 확인하세요." : "상세 가격 자료가 없습니다. 관측을 만들지 않습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("table", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("caption", { children: [
					"제공된 원문 ",
					assessment ? "추정가격" : "현물가격",
					" · 달러/배럴"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("th", {
					scope: "col",
					children: "기준일"
				}), /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("th", {
					scope: "col",
					children: "가격 (USD/BBL)"
				})] }) }),
				/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("tbody", { children: window.rows.map((point) => /* @__PURE__ */ (0, import_jsx_runtime$7.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("th", {
					scope: "row",
					children: point.date
				}), /* @__PURE__ */ (0, import_jsx_runtime$7.jsx)("td", { children: point.value ?? "미제공" })] }, point.date)) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$7.jsx)(ChartSoftwareNotices, {})
		]
	});
}
var import_react$7, import_jsx_runtime$7;
function init_SpotCommodityHistoryDetail() {
	return (init_SpotCommodityHistoryDetail = __esmMin((() => {
		import_react$7 = require_react();
		init_IconButton();
		init_PublicReferenceLineChart();
		init_CommodityHistoryDetail();
		init_commodity_history_detail();
		import_jsx_runtime$7 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/NpayCommodityRows.tsx
function NpayCommodityRows({ interest, onlyInterest = false, afterBrent }) {
	const rows = readNpayCommodities();
	const visibleRows = rows.filter((row) => !onlyInterest || interest?.ids.includes(row.id));
	const [detailId, setDetailId] = (0, import_react$6.useState)(null), opener = (0, import_react$6.useRef)(null), panelId = (0, import_react$6.useId)();
	const selectedRow = visibleRows.find((row) => row.id === detailId);
	(0, import_react$6.useEffect)(() => {
		if (detailId && !visibleRows.some((row) => row.id === detailId)) setDetailId(null);
	}, [detailId, visibleRows]);
	const closeDetail = () => {
		setDetailId(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!rows.some((r) => !onlyInterest || interest?.ids.includes(r.id)) && !afterBrent) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)(import_jsx_runtime$6.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("dl", {
		className: "public-commodity-row public-commodity-market-snapshots",
		children: [rows.map((row) => {
			if (onlyInterest && !interest?.ids.includes(row.id)) return row.code === "LCOcv1" ? /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)(import_react$6.Fragment, { children: afterBrent }, row.id) : null;
			const q = row.quote, segments = q ? miniSegments(row.points) : [], selected = interest?.ids.includes(row.id) ?? false;
			const averageWindows = ["3m", "7d"].map((period) => commodityWindowAverage(row.points, row.historyAsOf, period, row.unit));
			const last = row.points.at(-1)?.value, prior = row.points.at(-2)?.value;
			const comparison = last != null && prior != null ? compareDecimalStrings(last, prior) : null;
			const trendDirection = comparison === null ? "unknown" : comparison > 0 ? "up" : comparison < 0 ? "down" : "flat";
			const percent = q ? zero$1(q.percent) && !zero$1(q.change) ? `0.01% 미만 ${q.direction === "down" ? "하락" : "상승"}` : `${q.direction === "up" ? "+" : ""}${q.percent}%` : null;
			return /* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)(import_react$6.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("div", {
				"data-npay-commodity": row.code,
				"data-supply-status": q ? "stored-reference" : "unconnected",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("span", {
						className: "commodity-row-name",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("button", {
							type: "button",
							className: "commodity-detail-open",
							"aria-label": `${row.label} 상세 추이`,
							"aria-expanded": detailId === row.id,
							"aria-controls": detailId === row.id ? panelId : void 0,
							onClick: (event) => {
								opener.current = event.currentTarget;
								setDetailId(row.id);
							},
							children: row.label
						}), /* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)(MarketDataHelp, {
							label: row.label,
							brief: `${q?.exchange ?? "공급 미확인"} 근월 선물의 보관 시세입니다.`,
							asOf: q?.asOf,
							receivedAt: q?.receivedAt,
							sourceUrl: row.sourceUrl,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									q?.rawSourceName ?? "가격 자료 미확인",
									" · Npay 증권 · 원문 식별자 ",
									row.code,
									". 현물·ETF·Micro 계약이 아닙니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									"단위 ",
									row.unit === "USc/BSH" ? "미국 센트/부셸 (USc/BSH) · 달러/부셸 아님" : row.unit,
									". ",
									q ? `현재 표시 월물 ${q.month}` : "월물 미확인",
									". 근월물 교체 시 대상 월물이 바뀌는 공급자 시리즈이며, 고정 월물의 장기 이력으로 표시하지 않습니다. 교체 기준·과거 시점별 월물은 미확인입니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									"가격 기준 ",
									q?.asOf ?? "미확인",
									" · 원문 수신 ",
									q?.receivedAt ?? "미확인",
									". 공급자 현지 시각과 수신시각은 서로 다릅니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [q?.priceType === "DELAYED_PRICE" ? `제공자 지연시세 · 명시 지연 ${q.delayMinutes ?? "미확인"}분` : "제공자 종가 자료 · 정확 지연시간 미확인", ". 현재 화면은 고정 보관본으로 실시간·자동 갱신이 아닙니다."] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									"증감·등락률은 제공자가 각각 반올림해 제공한 값입니다. 표시가격으로 다시 계산하지 않았으며 정확 비교 기준시각은 미확인입니다. 원문 가격 ",
									q?.rawPrice ?? "미확인",
									" · ",
									row.unit,
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									"미니추이는 별도 일별 원문 ",
									row.points.filter((p) => p.value !== null).length,
									"관측 · ",
									row.points[0]?.date ?? "미확인",
									"–",
									row.historyAsOf ?? "미확인",
									". 현재 시세를 이력 끝에 붙이지 않았습니다. 월물 교체·조정 방식이 확인되지 않아 고정계약 수익률 비교용이 아닙니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("p", { children: [
									"이력 수신 ",
									row.historyReceivedAt ?? "미확인",
									". 미연결은 0이 아니며 없는 관측점을 만들지 않습니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)(CommodityAverageExplanation, { windows: averageWindows }),
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("a", {
									href: row.sourceUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Npay 원문"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("span", {
						className: "commodity-row-meta",
						children: q ? `${q.exchange} · ${q.month}` : "시세 미확인"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("dd", {
						className: "public-commodity-trend",
						"data-direction": trendDirection,
						children: q && segments.length ? /* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("svg", {
							viewBox: "0 0 96 32",
							preserveAspectRatio: "xMinYMid meet",
							role: "img",
							"aria-label": `${row.label} 제공자 일별 근월물 추이`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("title", { children: `${row.points[0]?.date}–${row.historyAsOf} · ${row.unit} · 근월물 시리즈 · 월물 교체 방식 미확인 · 현재값 추가 없음 · 선 색은 마지막 두 일별 관측 비교` }),
								averageWindows.map((w) => {
									const y = commodityAverageLineY(w, row.points);
									return y === null ? null : /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("line", {
										"data-commodity-reference": w.period,
										x1: "4",
										x2: "92",
										y1: y,
										y2: y,
										strokeDasharray: "3 3",
										children: /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("title", { children: `${w.period === "3m" ? "3개월" : "1주일"} 관측 평균 ${w.display} ${w.unit} · 이력 기준 ${row.historyAsOf}` })
									}, w.period);
								}),
								segments.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("polyline", { points: s.map((p) => `${p.x},${p.y}`).join(" ") }, i))
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("span", { children: "추이 미확인" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)(CommodityAverages, {
						windows: averageWindows,
						asOf: row.historyAsOf
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$6.jsxs)("dd", {
						className: "market-row-price-pair",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("strong", {
							"aria-description": q ? `${q.asOf} · ${q.rawPrice} ${row.unit} · ${row.code} · 월물 ${q.month} · 보관시세` : void 0,
							children: q ? `${amount(q.price, row.unit)}${row.unit === "USD/LBS" ? "/lb" : ""}` : "—"
						}), /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("span", {
							className: "public-commodity-change",
							"data-direction": q?.direction ?? "unknown",
							"aria-description": q ? `제공자 증감 ${q.change} ${row.unit} · 등락률 ${q.percent}% · 정확 비교 기준시각 미확인` : "자료 미연결",
							children: q ? `${amount(q.change, row.unit, true)} (${percent})` : "등락 미확인"
						})]
					}),
					interest && /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)("button", {
						type: "button",
						className: "public-commodity-interest",
						"aria-pressed": selected,
						"aria-label": `${row.label} 관심 ${selected ? "해제" : "추가"}`,
						onClick: () => interest.onToggle(row.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)(AppIcon, {
							icon: Heart,
							size: 18
						})
					}) })
				]
			}), row.code === "LCOcv1" ? afterBrent : null] }, row.id);
		}), !rows.some((r) => r.code === "LCOcv1") ? afterBrent : null]
	}), selectedRow && /* @__PURE__ */ (0, import_jsx_runtime$6.jsx)(CommodityHistoryDetail, {
		id: panelId,
		row: selectedRow,
		onClose: closeDetail
	}, selectedRow.id)] });
}
var import_react$6, import_jsx_runtime$6, zero$1, precision, amount;
function init_NpayCommodityRows() {
	return (init_NpayCommodityRows = __esmMin((() => {
		init_commodityWindowAverage();
		init_CommodityAverages();
		import_react$6 = require_react();
		init_CommodityHistoryDetail();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_PublicTreasuryCurve();
		init_npay_commodities();
		init_portfolio();
		import_jsx_runtime$6 = require_jsx_runtime();
		zero$1 = (s) => /^-?0(?:\.0+)?$/.test(s);
		precision = (s) => s.split(".")[1]?.length ?? 0;
		amount = (value, unit, signed = false) => unit === "USc/BSH" ? `${signed && !value.startsWith("-") && !zero$1(value) ? "+" : ""}${formatDecimal(value)}¢` : formatMoney({
			currency: "USD",
			amount: value
		}, signed, precision(value));
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/DubaiSpotRow.tsx
/** A dl row composed into the existing commodity owner; no second list gap. */
function DubaiSpotRow({ interest, snapshot = opinet_dubai_capture_default, detail }) {
	const quote = readDubaiSpot(snapshot), change = quote ? dubaiSpotComparison(quote) : null;
	const direction = !change ? "unknown" : zero(change.delta) ? "flat" : change.delta.startsWith("-") ? "down" : "up";
	const percent = change?.percent;
	const percentLabel = percent == null ? "등락률 미확인" : zero(percent) && change && !zero(change.delta) ? `0.01% 미만 ${direction === "down" ? "하락" : "상승"}` : `${percent.startsWith("-") || zero(percent) ? "" : "+"}${percent}%`;
	const selected = interest?.ids.includes("commodity:dubai-spot") ?? false;
	const points = quote ? [quote.previous, quote.latest].map((p) => ({
		date: p.date,
		value: p.close
	})) : [], segments = quote ? miniSegments(points) : [];
	const averageWindows = ["3m", "7d"].map((period) => commodityWindowAverage(points, quote?.latest.date ?? null, period, "USD/barrel"));
	return /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("div", {
		"data-opinet-commodity": "dubai-spot",
		"data-commodity-averages": "present",
		"data-supply-status": quote ? "stored-spot-assessment" : "unconnected",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("span", {
				className: "commodity-row-name",
				children: [detail ? /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("button", {
					type: "button",
					className: "commodity-detail-open",
					"aria-label": "두바이유 현물 상세 추이",
					"aria-expanded": detail.expanded,
					"aria-controls": detail.expanded ? detail.id : void 0,
					disabled: !quote,
					onClick: (event) => {
						if (quote) detail.onOpen(event.currentTarget);
					},
					children: "두바이유 현물"
				}) : /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(import_jsx_runtime$5.Fragment, { children: "두바이유 현물" }), /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)(MarketDataHelp, {
					label: "두바이유 현물",
					brief: "싱가포르 두바이 현물의 추정가격입니다.",
					asOf: quote?.latest.date,
					receivedAt: quote?.receivedAt,
					sourceUrl: DUBAI_SPOT_SOURCE,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", { children: "한국석유공사 오피넷 · 싱가포르 Dubai 현물 가격 추정값입니다. 실제 체결가·스왑선물·월평균이 아닙니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", { children: "단위 달러/배럴. 원/리터 표와 구분한 달러 원문입니다. 선물 월물을 적용하지 않습니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("p", { children: [
							"가격 기준일 ",
							quote?.latest.date ?? "미확인",
							" · 원문 수신 ",
							quote?.receivedAt ?? "미확인",
							". 일자만 제공되며 수신시각은 가격시각이 아닙니다."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", { children: "원천 조사주기는 화~토, 현지 T일 가격을 T+1일 조사합니다. 정확 공표시각·고정 지연시간·다음 갱신시각은 미확인입니다. 고정 보관본으로 실시간·자동 갱신이 아닙니다." }),
						quote && change ? /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)(import_jsx_runtime$5.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("p", { children: [
							"비교 기준 ",
							quote.previous.date,
							" · 원문 ",
							quote.previous.close,
							" → ",
							quote.latest.close,
							" USD/barrel. 차이 ",
							change.delta,
							" 달러/배럴과 등락률은 두 제공 관측에서 계산했으며 제공자가 공표한 등락률이 아닙니다."
						] }), /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", { children: "미니추이는 제공된 실제 추정관측 2개만 연결합니다. 장기 이력이나 중간 날짜의 가격을 생성하지 않습니다." })] }) : /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("p", { children: "자료 미연결 · 값·등락·추이를 0이나 다른 상품으로 채우지 않습니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(CommodityAverageExplanation, {
							windows: averageWindows,
							kind: "spot"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("a", {
							href: DUBAI_SPOT_SOURCE,
							target: "_blank",
							rel: "noopener noreferrer",
							children: "한국석유공사 오피넷 원문"
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("span", {
				className: "commodity-row-meta",
				children: "싱가포르 · 추정가격"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("dd", {
				className: "public-commodity-trend",
				"data-direction": direction,
				children: quote && segments.length ? /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("svg", {
					viewBox: "0 0 96 32",
					preserveAspectRatio: "xMinYMid meet",
					role: "img",
					"aria-label": "두바이유 현물 제공 추정관측 2개",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("title", { children: `${quote.previous.date}–${quote.latest.date} · ${quote.previous.close} → ${quote.latest.close} USD/barrel · 실제 제공 추정값 2개 · 장기 이력 아님` }),
						averageWindows.map((w) => {
							const y = commodityAverageLineY(w, points);
							return y === null ? null : /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("line", {
								"data-commodity-reference": w.period,
								x1: "4",
								x2: "92",
								y1: y,
								y2: y,
								strokeDasharray: "3 3",
								children: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("title", { children: `${w.period === "3m" ? "3개월" : "1주일"} 현물 관측 평균 ${w.display} ${w.unit} · 이력 기준 ${quote?.latest.date}` })
							}, w.period);
						}),
						segments.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("polyline", { points: s.map((p) => `${p.x},${p.y}`).join(" ") }, i))
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("span", { children: "추이 미확인" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(CommodityAverages, {
				windows: averageWindows,
				asOf: quote?.latest.date ?? null,
				kind: "spot"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("dd", {
				className: "market-row-price-pair",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("strong", {
					"aria-description": quote ? `${quote.latest.date} · 추정가격 · 원문 ${quote.latest.close} USD/barrel` : void 0,
					children: quote ? formatMoney({
						currency: "USD",
						amount: quote.latest.close
					}) : "—"
				}), /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("span", {
					className: "public-commodity-change",
					"data-direction": direction,
					"aria-description": quote && change ? `${quote.previous.date} 제공 관측 대비 ${change.delta} USD/barrel · 기준 ${quote.latest.date}` : "자료 미연결",
					children: change ? `${formatMoney({
						currency: "USD",
						amount: change.delta
					}, true, 2)} (${percentLabel})` : "등락 미확인"
				})]
			}),
			interest && /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("button", {
				type: "button",
				className: "public-commodity-interest",
				"aria-pressed": selected,
				"aria-label": `두바이유 현물 관심 ${selected ? "해제" : "추가"}`,
				onClick: () => interest.onToggle("commodity:dubai-spot"),
				children: /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(AppIcon, {
					icon: Heart,
					size: 18
				})
			}) })
		]
	});
}
var import_jsx_runtime$5, zero;
function init_DubaiSpotRow() {
	return (init_DubaiSpotRow = __esmMin((() => {
		init_commodityWindowAverage();
		init_CommodityAverages();
		init_heart();
		init_AppIcon();
		init_MarketDataHelp();
		init_PublicTreasuryCurve();
		init_opinet_dubai();
		init_opinet_dubai_capture();
		import_jsx_runtime$5 = require_jsx_runtime();
		zero = (s) => /^-?0(?:\.0+)?$/.test(s);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/public-commodities.css
function init_public_commodities() {
	return (init_public_commodities = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-commodities/public-commodities.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-commodities/PublicCommodities.tsx
/** Instrument identity is available independently of price supply. */
function PublicCommodities({ interest, onlyInterest = false, snapshot = personal_wti_observation_default } = {}) {
	const id = COMMODITY_INTEREST_IDS[0], selected = interest?.ids.includes(id) ?? false;
	const showWti = !onlyInterest || selected;
	const showDubai = !onlyInterest || interest?.ids.includes("commodity:dubai-spot");
	const quote = readWtiSnapshot(snapshot), comparison = quote ? wtiSnapshotComparison(quote) : null, dubaiQuote = readDubaiSpot(opinet_dubai_capture_default);
	const [detail, setDetail] = (0, import_react$5.useState)(null), opener = (0, import_react$5.useRef)(null), panelId = (0, import_react$5.useId)();
	(0, import_react$5.useEffect)(() => {
		if (detail === "wti" && (!showWti || !quote) || detail === "dubai" && (!showDubai || !dubaiQuote)) setDetail(null);
	}, [
		detail,
		showWti,
		showDubai,
		quote,
		dubaiQuote
	]);
	const closeDetail = () => {
		setDetail(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	if (!showWti && !showDubai && !NPAY_COMMODITY_INTEREST_IDS.some((key) => interest?.ids.includes(key))) return null;
	const points = quote ? [quote.previous, quote.latest].map((o) => ({
		date: o.date,
		value: o.close
	})) : [], segments = quote ? miniSegments(points) : [];
	const averageWindows = ["3m", "7d"].map((period) => commodityWindowAverage(points, quote?.latest.date ?? null, period, "USD/barrel"));
	const direction = comparison?.delta.startsWith("-") ? "down" : comparison?.delta === "0" ? "flat" : comparison ? "up" : "unknown";
	const percent = comparison?.percent;
	const percentLabel = percent == null ? "등락률 미확인" : /^-?0(?:\.0+)?$/.test(percent) && comparison && !/^-?0(?:\.0+)?$/.test(comparison.delta) ? `0.01% 미만 ${direction === "down" ? "하락" : "상승"}` : `${percent.startsWith("-") || /^-?0(?:\.0+)?$/.test(percent) ? "" : "+"}${percent}%`;
	const changeLabel = comparison ? `${formatMoney({
		currency: "USD",
		amount: comparison.delta
	}, true, 2)} (${percentLabel})` : "등락 미확인";
	const wtiHelp = /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)(MarketDataHelp, {
		floating: true,
		compact: true,
		label: "WTI 현물",
		brief: "미국 쿠싱 인도 WTI 현물가격입니다.",
		asOf: quote?.latest.date,
		receivedAt: quote?.receivedAt,
		sourceUrl: quote?.source ?? "https://www.eia.gov/dnav/pet/hist/RWTCD.htm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "Cushing, Oklahoma 인도 WTI 현물 FOB 자료입니다. 선물·ETF 가격이 아닙니다." }),
			quote ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)(import_jsx_runtime$4.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "FRED · DCOILWTICO · EIA · RWTCD · 일별 현물가격" }),
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("p", { children: [
					"기준일 ",
					quote.latest.date,
					" · 원문 수신 ",
					quote.receivedAt,
					". 수신시각은 가격 기준시각이 아닙니다."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "정확한 공표시각·현재 대비 지연 시간·다음 갱신시각은 미확인입니다." }),
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("p", { children: [
					quote.previous.date,
					" 관측 대비 ",
					comparison.delta,
					" 달러/배럴"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "실시간·자동 갱신 공급이 아닙니다." }),
				/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("a", {
					href: quote.source,
					target: "_blank",
					rel: "noopener noreferrer",
					children: "FRED 원문"
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "데이터 미연결 · 기준일 미확인. 실시간 가격이나 전일 등락을 제공하지 않습니다." }),
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(CommodityAverageExplanation, {
				windows: averageWindows,
				kind: "spot"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("a", {
				href: "https://www.eia.gov/dnav/pet/hist/RWTCD.htm",
				target: "_blank",
				rel: "noreferrer",
				children: "EIA 원천"
			}) })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("section", {
		className: "public-commodities",
		"aria-label": "원자재",
		"data-commodity-source-mode": "stored-public-reference",
		"data-interest-collection": onlyInterest ? "true" : void 0,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("h2", { children: "원자재" }), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(MarketDataHelp, {
					floating: true,
					compact: true,
					label: "원자재",
					summary: [
						"현물·근월 선물의 보관 시세입니다.",
						"상품마다 기준시각·단위·월물이 다릅니다.",
						"저장한 자료 · 자동 갱신 없음"
					],
					children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", { children: "금·은·WTI 선물·브렌트유·천연가스·구리·옥수수·대두·소맥의 Npay 증권 보관본, 한국석유공사 오피넷의 두바이유 현물 추정가격, 별도 FRED/EIA WTI 현물을 구분합니다. 각 이름 옆 ⓘ에서 정확 대상·단위·기준/수신·자료 한계를 확인합니다. 선물에만 월물을 적용하며 두바이 현물은 선물·월평균으로 대체하지 않습니다." })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(NpayCommodityRows, {
				interest,
				onlyInterest,
				afterBrent: showDubai ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(DubaiSpotRow, {
					interest,
					snapshot: opinet_dubai_capture_default,
					detail: {
						id: panelId,
						expanded: detail === "dubai",
						onOpen: (button) => {
							opener.current = button;
							setDetail("dubai");
						}
					}
				}) : void 0
			}),
			showWti && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(import_jsx_runtime$4.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("dl", {
				className: "public-commodity-row",
				children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("div", {
					"data-commodity-series": "RWTCD",
					"data-commodity-averages": "present",
					"data-supply-status": quote ? "daily-snapshot" : "unconnected",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("span", {
							className: "commodity-row-name",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("button", {
									type: "button",
									className: "commodity-detail-open",
									"aria-label": "WTI 현물 상세 추이",
									"aria-expanded": detail === "wti",
									"aria-controls": detail === "wti" ? panelId : void 0,
									disabled: !quote,
									onClick: (event) => {
										if (!quote) return;
										opener.current = event.currentTarget;
										setDetail("wti");
									},
									children: "WTI 현물"
								}),
								" ",
								wtiHelp
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", { children: "Cushing, OK · FOB" })] }),
						quote && segments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("dd", {
							className: "public-commodity-trend",
							"data-direction": direction,
							children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("svg", {
								viewBox: "0 0 96 32",
								preserveAspectRatio: "xMinYMid meet",
								role: "img",
								"aria-label": "WTI 현물 최근 2개 실제 관측",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("title", { children: `${quote.previous.date}–${quote.latest.date} · 실제 2개 관측 · 달러/배럴 · 장기 이력 아님` }),
									averageWindows.map((w) => {
										const y = commodityAverageLineY(w, points);
										return y === null ? null : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("line", {
											"data-commodity-reference": w.period,
											x1: "4",
											x2: "92",
											y1: y,
											y2: y,
											strokeDasharray: "3 3",
											children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("title", { children: `${w.period === "3m" ? "3개월" : "1주일"} 현물 관측 평균 ${w.display} ${w.unit} · 이력 기준 ${quote?.latest.date}` })
										}, w.period);
									}),
									segments.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("polyline", { points: s.map((p) => `${p.x},${p.y}`).join(" ") }, i))
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(CommodityAverages, {
							windows: averageWindows,
							asOf: quote?.latest.date ?? null,
							kind: "spot"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("dd", {
							className: "market-row-price-pair",
							children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("strong", {
								"aria-description": quote ? `${quote.latest.date} · 일별가격 · WTI 현물 · 원문 ${quote.latest.close} USD/barrel` : void 0,
								children: quote ? formatMoney({
									currency: "USD",
									amount: quote.latest.close
								}) : "—"
							}), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
								className: "public-commodity-change",
								"data-direction": direction,
								"aria-description": quote ? `${quote.previous.date} 대비 실제 제공 관측 가격 차이 · ${comparison.delta} USD/barrel · 기준 ${quote.latest.date}` : "데이터 미연결 · 기준일 미확인",
								children: changeLabel
							})]
						}),
						interest && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("button", {
							type: "button",
							className: "public-commodity-interest",
							"aria-pressed": selected,
							"aria-label": `WTI 현물 관심 ${selected ? "해제" : "추가"}`,
							onClick: () => interest.onToggle(id),
							children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(AppIcon, {
								icon: Heart,
								size: 18
							})
						}) })
					]
				})
			}) }),
			detail === "wti" && showWti && quote && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(SpotCommodityHistoryDetail, {
				id: panelId,
				label: "WTI 현물",
				points: [quote.previous, quote.latest].map((point) => ({
					date: point.date,
					value: point.close
				})),
				asOf: quote.latest.date,
				receivedAt: quote.receivedAt,
				sourceUrl: quote.source,
				onClose: closeDetail
			}, "wti"),
			detail === "dubai" && showDubai && dubaiQuote && /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)(SpotCommodityHistoryDetail, {
				id: panelId,
				label: "두바이유 현물",
				points: [dubaiQuote.previous, dubaiQuote.latest].map((point) => ({
					date: point.date,
					value: point.close
				})),
				asOf: dubaiQuote.latest.date,
				receivedAt: dubaiQuote.receivedAt,
				sourceUrl: "https://www.opinet.co.kr/glopcoilSelect.do",
				assessment: true,
				onClose: closeDetail
			}, "dubai")
		]
	});
}
var import_react$5, import_jsx_runtime$4, COMMODITY_INTEREST_IDS;
function init_PublicCommodities() {
	return (init_PublicCommodities = __esmMin((() => {
		init_commodityWindowAverage();
		init_CommodityAverages();
		import_react$5 = require_react();
		init_SpotCommodityHistoryDetail();
		init_opinet_dubai_capture();
		init_heart();
		init_personal_wti_observation();
		init_wti_snapshot();
		init_AppIcon();
		init_MarketDataHelp();
		init_PublicTreasuryCurve();
		init_NpayCommodityRows();
		init_npay_commodities();
		init_opinet_dubai();
		init_DubaiSpotRow();
		init_public_commodities();
		import_jsx_runtime$4 = require_jsx_runtime();
		COMMODITY_INTEREST_IDS = [
			"commodity:wti",
			...NPAY_COMMODITY_INTEREST_IDS,
			DUBAI_SPOT_ID
		];
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/marketWatchlist.ts
/** The new namespace becomes authoritative after the first explicit write. */
function createMarketWatchlist(storage, allowedIds, legacyFxIds) {
	if (!storage) return createMarketInterestStore(null, allowedIds);
	let migrating = false;
	let initialized = false;
	let legacyRaw = null;
	return createMarketInterestStore({
		getItem() {
			const current = storage.getItem(KEY);
			if (!initialized) {
				initialized = true;
				migrating = current === null;
				if (migrating) {
					legacyRaw = storage.getItem(LEGACY_KEY);
					if (createMarketInterestStore({
						getItem: () => legacyRaw,
						setItem: () => {
							throw new Error("Read-only legacy validation");
						}
					}, legacyFxIds).getSnapshot().error === "corrupt") return "{";
				}
			} else if (migrating) {
				if (current !== null || storage.getItem(LEGACY_KEY) !== legacyRaw) return `${legacyRaw ?? ""}\n#migration-conflict`;
			}
			return migrating ? legacyRaw : current;
		},
		setItem(_key, value) {
			storage.setItem(KEY, value);
			migrating = false;
		}
	}, allowedIds);
}
var KEY, LEGACY_KEY;
function init_marketWatchlist() {
	return (init_marketWatchlist = __esmMin((() => {
		KEY = "stockpin.market.watchlist.v1";
		LEGACY_KEY = "stockpin.market.interests.v1";
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/useMarketWatchlist.ts
function useMarketWatchlist(allowedIds, legacyFxIds) {
	const createStore = () => {
		let storage = null;
		try {
			if (typeof window !== "undefined") storage = window.localStorage;
		} catch {}
		return createMarketWatchlist(storage, allowedIds, legacyFxIds);
	};
	const [store, setStore] = (0, import_react$4.useState)(() => createStore());
	const snapshot = (0, import_react$4.useSyncExternalStore)(store.subscribe, store.getSnapshot, store.getSnapshot);
	const [attempted, setAttempted] = (0, import_react$4.useState)(false);
	const onToggle = (id) => {
		setAttempted(true);
		store.toggle(id);
	};
	const messages = {
		future: "새 버전의 관심 목록입니다. 저장된 목록은 그대로 유지합니다.",
		corrupt: "관심 목록을 읽지 못했습니다. 저장된 내용은 그대로 유지합니다.",
		unavailable: "관심 저장소를 사용할 수 없습니다. 선택은 이번 화면에만 적용됩니다.",
		conflict: "다른 창에서 관심 목록이 바뀌었습니다. 이번 선택은 저장하지 않았습니다.",
		write_failed: "관심 목록 저장을 확인하지 못했습니다. 이번 선택은 저장 완료가 아닙니다."
	};
	const reload = () => {
		const next = createStore();
		if (next.getSnapshot().error || !next.getSnapshot().durable) {
			setAttempted("read_failed");
			return false;
		}
		setStore(next);
		setAttempted(false);
		return true;
	};
	const baseMessage = snapshot.error && (attempted || snapshot.error !== "unavailable" || typeof window !== "undefined") ? messages[snapshot.error] : null;
	const message = attempted === "read_failed" ? `${baseMessage ? baseMessage + " " : ""}저장된 목록을 다시 읽지 못해 이번 화면의 선택을 유지했습니다.` : baseMessage;
	return {
		snapshot,
		interest: {
			ids: snapshot.ids,
			onToggle
		},
		message,
		reload
	};
}
var import_react$4;
function init_useMarketWatchlist() {
	return (init_useMarketWatchlist = __esmMin((() => {
		import_react$4 = require_react();
		init_marketWatchlist();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/public-reference.css
function init_public_reference() {
	return (init_public_reference = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/public-reference.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/gauge-layout.css
function init_gauge_layout() {
	return (init_gauge_layout = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/gauge-layout.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/bitcoin-public/frozen.ts
function loadFrozenBitcoinState(previous = {
	release: null,
	error: null
}) {
	return updateBitcoinState(previous, latest, history);
}
var latest, history;
function init_frozen() {
	return (init_frozen = __esmMin((() => {
		init_adapter();
		latest = {
			"url": "https://api.alternative.me/fng/?limit=1&format=json",
			"status": 200,
			"receivedAt": "2026-11-21T02:45:43.585Z",
			"sha256": "68cc756d6c165115aa7654ef3248fdd7c86d2c8b68165f21cab3ce1485adc55d",
			"raw": "{\n	\"name\": \"Fear and Greed Index\",\n	\"data\": [\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1795219200\",\n			\"time_until_update\": \"76457\"\n		}\n	],\n	\"metadata\": {\n		\"error\": null\n	}\n}"
		};
		history = {
			"url": "https://api.alternative.me/fng/?limit=0&format=json",
			"status": 200,
			"receivedAt": "2026-11-21T02:45:44.931Z",
			"sha256": "47f5720e9f2b992ef21a1fc29ed13fbca10c6166498fb46805dca9d2e0a3f29d",
			"raw": "{\n	\"name\": \"Fear and Greed Index\",\n	\"data\": [\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1795219200\",\n			\"time_until_update\": \"76456\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1795132800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1795046400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794960000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794873600\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794787200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794700800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794614400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794528000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1794441600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1794355200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1794268800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1794182400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1794096000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1794009600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793923200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1793836800\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793750400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793664000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793577600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793491200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793404800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1793318400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1793232000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1793145600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1793059200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792972800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792886400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792800000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792713600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792627200\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792540800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792454400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792368000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792281600\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792195200\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1792108800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1792022400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791936000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791849600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791763200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791676800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791590400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791504000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791417600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791331200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791244800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791158400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1791072000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790985600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790899200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790812800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790726400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790640000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790553600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790467200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790380800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790294400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790208000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1790121600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1790035200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789948800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789862400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789776000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789689600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1789603200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1789516800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789430400\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789344000\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789257600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789171200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1789084800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788998400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788912000\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788825600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788739200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788652800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788566400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788480000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788393600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788307200\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788220800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788134400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1788048000\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787961600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787875200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787788800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787702400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787616000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787529600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787443200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787356800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787270400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1787184000\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1787097600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1787011200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786924800\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786838400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786752000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786665600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786579200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786492800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786406400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786320000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786233600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786147200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1786060800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1785974400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785888000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1785801600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785715200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785628800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785542400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1785456000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785369600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785283200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785196800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785110400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1785024000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784937600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784851200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784764800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784678400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1784592000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784505600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784419200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1784332800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1784246400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1784160000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1784073600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783987200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1783900800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1783814400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1783728000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783641600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783555200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783468800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1783382400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783296000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783209600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783123200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1783036800\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782950400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782864000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782777600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782691200\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782604800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782518400\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782432000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782345600\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782259200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782172800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782086400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1782000000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781913600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781827200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781740800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781654400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781568000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781481600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781395200\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781308800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781222400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781136000\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1781049600\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780963200\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780876800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780790400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780704000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780617600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780531200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780444800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780358400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1780272000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1780185600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780099200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1780012800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1779926400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1779840000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779753600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779667200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1779580800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779494400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779408000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779321600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779235200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1779148800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1779062400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778976000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778889600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778803200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778716800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778630400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1778544000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1778457600\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1778371200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778284800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778198400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1778112000\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1778025600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1777939200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777852800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1777766400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777680000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777593600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777507200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777420800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777334400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1777248000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777161600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1777075200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776988800\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776902400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776816000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776729600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776643200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776556800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1776470400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1776384000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1776297600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1776211200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1776124800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1776038400\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775952000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775865600\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775779200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775692800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775606400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775520000\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775433600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775347200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775260800\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775174400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775088000\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1775001600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774915200\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774828800\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774742400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774656000\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774569600\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774483200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774396800\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774310400\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774224000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774137600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1774051200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773964800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773878400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1773792000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1773705600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773619200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773532800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773446400\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773360000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773273600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773187200\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773100800\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1773014400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772928000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772841600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772755200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772668800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772582400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772496000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772409600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772323200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772236800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772150400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1772064000\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771977600\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771891200\"\n		},\n		{\n			\"value\": \"5\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771804800\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771718400\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771632000\"\n		},\n		{\n			\"value\": \"7\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771545600\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771459200\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771372800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771286400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771200000\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771113600\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1771027200\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770940800\"\n		},\n		{\n			\"value\": \"5\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770854400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770768000\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770681600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770595200\"\n		},\n		{\n			\"value\": \"7\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770508800\"\n		},\n		{\n			\"value\": \"6\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770422400\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770336000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770249600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770163200\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1770076800\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769990400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769904000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769817600\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769731200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1769644800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1769558400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1769472000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769385600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769299200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769212800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769126400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1769040000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1768953600\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1768867200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1768780800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1768694400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1768608000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1768521600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1768435200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1768348800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1768262400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1768176000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1768089600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1768003200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767916800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767830400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767744000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767657600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767571200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1767484800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767398400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1767312000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1767225600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1767139200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1767052800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766966400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766880000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766793600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766707200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766620800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766534400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766448000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766361600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766275200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766188800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766102400\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1766016000\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765929600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765843200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765756800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765670400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765584000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1765497600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1765411200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1765324800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765238400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765152000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1765065600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764979200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1764892800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1764806400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1764720000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764633600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764547200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1764460800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1764374400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764288000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764201600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764115200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1764028800\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763942400\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763856000\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763769600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763683200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763596800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763510400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763424000\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763337600\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763251200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763164800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1763078400\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762992000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762905600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1762819200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1762732800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762646400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762560000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762473600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1762387200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762300800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1762214400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1762128000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1762041600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761955200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761868800\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761782400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1761696000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1761609600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1761523200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761436800\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761350400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761264000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761177600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1761091200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1761004800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760918400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760832000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1760745600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1760659200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760572800\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760486400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760400000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760313600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1760227200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1760140800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1760054400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759968000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759881600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759795200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759708800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759622400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759536000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759449600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1759363200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1759276800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1759190400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1759104000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1759017600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758931200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758844800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758758400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758672000\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758585600\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1758499200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1758412800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1758326400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1758240000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1758153600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1758067200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757980800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757894400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1757808000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757721600\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1757635200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757548800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757462400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757376000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757289600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1757203200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757116800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1757030400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756944000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1756857600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756771200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1756684800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756598400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1756512000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756425600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756339200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756252800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756166400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1756080000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1755993600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755907200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1755820800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1755734400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1755648000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755561600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755475200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755388800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755302400\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755216000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755129600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1755043200\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754956800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754870400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754784000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754697600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754611200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754524800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1754438400\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754352000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754265600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1754179200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754092800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1754006400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753920000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753833600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753747200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753660800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753574400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753488000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753401600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753315200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753228800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753142400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1753056000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752969600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752883200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752796800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752710400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752624000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752537600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752451200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752364800\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1752278400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752192000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752105600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1752019200\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751932800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751846400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751760000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751673600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751587200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751500800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751414400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751328000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751241600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751155200\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1751068800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750982400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750896000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750809600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750723200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1750636800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1750550400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1750464000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1750377600\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750291200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1750204800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750118400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1750032000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749945600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749859200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749772800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749686400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749600000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749513600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749427200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749340800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1749254400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1749168000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1749081600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748995200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748908800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748822400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748736000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1748649600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748563200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748476800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748390400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748304000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748217600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748131200\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1748044800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1747958400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747872000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747785600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747699200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747612800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747526400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747440000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747353600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747267200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747180800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747094400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1747008000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746921600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746835200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746748800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746662400\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746576000\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746489600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1746403200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746316800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746230400\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1746144000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1746057600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745971200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745884800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1745798400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745712000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745625600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745539200\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745452800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1745366400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1745280000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1745193600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1745107200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1745020800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744934400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744848000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744761600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744675200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744588800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744502400\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744416000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1744329600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1744243200\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1744156800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1744070400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1743984000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743897600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743811200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743724800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1743638400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743552000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743465600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743379200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743292800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743206400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743120000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1743033600\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1742947200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742860800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742774400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742688000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742601600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742515200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1742428800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742342400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742256000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742169600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1742083200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741996800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741910400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741824000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741737600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1741651200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1741564800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741478400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741392000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1741305600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1741219200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1741132800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1741046400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1740960000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1740873600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1740787200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1740700800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1740614400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1740528000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1740441600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1740355200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1740268800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1740182400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1740096000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1740009600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1739923200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739836800\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739750400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739664000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739577600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739491200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739404800\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1739318400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1739232000\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1739145600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1739059200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1738972800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1738886400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1738800000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1738713600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738627200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1738540800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738454400\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738368000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1738281600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738195200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738108800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1738022400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737936000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737849600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737763200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737676800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737590400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1737504000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1737417600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1737331200\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1737244800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1737158400\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1737072000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736985600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736899200\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736812800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736726400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736640000\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736553600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1736467200\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736380800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736294400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1736208000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1736121600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1736035200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735948800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735862400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735776000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735689600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735603200\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735516800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735430400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735344000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735257600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1735171200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1735084800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734998400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734912000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734825600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734739200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734652800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1734566400\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734480000\"\n		},\n		{\n			\"value\": \"87\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734393600\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734307200\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734220800\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734134400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1734048000\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733961600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1733875200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733788800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733702400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733616000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1733529600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1733443200\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733356800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733270400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733184000\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733097600\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1733011200\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732924800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732838400\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732752000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1732665600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732579200\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732492800\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732406400\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732320000\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732233600\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732147200\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1732060800\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731974400\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731888000\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731801600\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731715200\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731628800\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731542400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731456000\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731369600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731283200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1731196800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1731110400\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1731024000\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1730937600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730851200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730764800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730678400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730592000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730505600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730419200\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1730332800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1730246400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730160000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1730073600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729987200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729814400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729728000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729641600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729555200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729468800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729382400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729296000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729209600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729123200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1729036800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1728950400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728864000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728777600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728691200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1728604800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1728518400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728432000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728345600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728259200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728172800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1728086400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1728000000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1727913600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1727827200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1727740800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1727654400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1727568000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1727481600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1727395200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1727308800\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1727222400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1727136000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1727049600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726963200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726876800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726790400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726704000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726617600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726531200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726444800\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726358400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1726272000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726185600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726099200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1726012800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725926400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725840000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725753600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1725667200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1725580800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725494400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725408000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725321600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725235200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725148800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1725062400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724976000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724889600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724803200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1724716800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1724630400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1724544000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1724457600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724371200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724284800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724198400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724112000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1724025600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723939200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1723852800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723766400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723680000\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723593600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723507200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1723420800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723334400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1723248000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1723161600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1723075200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1722988800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1722902400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1722816000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1722729600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1722643200\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722556800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1722470400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722384000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722297600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722211200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722124800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1722038400\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721952000\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721865600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721779200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721692800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721606400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721520000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721433600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721347200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721260800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721174400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1721088000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1721001600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720915200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1720828800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1720742400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720656000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720569600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720483200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720396800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720310400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720224000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720137600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1720051200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719964800\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719878400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719792000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719705600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1719619200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719532800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1719446400\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1719360000\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1719273600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719187200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1719100800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1719014400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718928000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718841600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718755200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718668800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718582400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718496000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718409600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718323200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718236800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718150400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1718064000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717977600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717891200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717804800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1717718400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1717632000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717545600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717459200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717372800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717286400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717200000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717113600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1717027200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716940800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716854400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716768000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716681600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1716595200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716508800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1716422400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1716336000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1716249600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716163200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1716076800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715990400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715904000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715817600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715731200\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715644800\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715558400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715472000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1715385600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715299200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715212800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715126400\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1715040000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714953600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714867200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714780800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1714694400\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1714608000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1714521600\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714435200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714348800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714262400\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714176000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714089600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1714003200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713916800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713830400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713744000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713657600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713571200\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713484800\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713398400\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713312000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713225600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713139200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1713052800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1712966400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712880000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712793600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712707200\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712620800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712534400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712448000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1712361600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712275200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1712188800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1712102400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1712016000\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1711929600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711843200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711756800\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1711670400\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1711584000\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1711497600\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1711411200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711324800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711238400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711152000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1711065600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710979200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1710892800\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710806400\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710720000\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710633600\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710547200\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710460800\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710374400\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710288000\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710201600\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710115200\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1710028800\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709942400\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709856000\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709769600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1709683200\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709596800\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709510400\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709424000\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709337600\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709251200\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709164800\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1709078400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1708992000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708905600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708819200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708732800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1708646400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708560000\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1708473600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708387200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708300800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708214400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1708128000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1708041600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707955200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707868800\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1707782400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707696000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707609600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707523200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707436800\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707350400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707264000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707177600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707091200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1707004800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706918400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706832000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706745600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706659200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706572800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706486400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1706400000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1706313600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1706227200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1706140800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1706054400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1705968000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705881600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705795200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1705708800\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1705622400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705536000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705449600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705363200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1705276800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705190400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705104000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1705017600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1704931200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704844800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1704758400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704672000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704585600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704499200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704412800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704326400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704240000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704153600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1704067200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703980800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703894400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703808000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703721600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703635200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703548800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703462400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703376000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703289600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703203200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703116800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1703030400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702944000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702857600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702771200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702684800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702598400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702512000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702425600\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702339200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702252800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702166400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1702080000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701993600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701907200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701820800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701734400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701648000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701561600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701475200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701388800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701302400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701216000\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701129600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1701043200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700956800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700870400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700784000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700697600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700611200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700524800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700438400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700352000\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700265600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700179200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700092800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1700006400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699920000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699833600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699747200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699660800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699574400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699488000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699401600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699315200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699228800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699142400\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1699056000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698969600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698883200\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698796800\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698710400\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698624000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698537600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698451200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698364800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698278400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698192000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1698105600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1698019200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697932800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1697846400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697760000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697673600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697587200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697500800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697414400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1697328000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1697241600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1697155200\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1697068800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696982400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696896000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696809600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696723200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696636800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696550400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696464000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696377600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696291200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696204800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696118400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1696032000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1695945600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695859200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695772800\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695686400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1695600000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695513600\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1695427200\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695340800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1695254400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1695168000\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1695081600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694995200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694908800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694822400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694736000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694649600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694563200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694476800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694390400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694304000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694217600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694131200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1694044800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693958400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693872000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693785600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693699200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693612800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693526400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1693440000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1693353600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693267200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693180800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693094400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1693008000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692921600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692835200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692748800\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692662400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692576000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692489600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692403200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1692316800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1692230400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1692144000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1692057600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691971200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691884800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691798400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691712000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691625600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691539200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691452800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691366400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691280000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691193600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691107200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1691020800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690934400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690848000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690761600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690675200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690588800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690502400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690416000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690329600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690243200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1690156800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1690070400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1689984000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1689897600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689811200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1689724800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689638400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1689552000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689465600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689379200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689292800\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689206400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689120000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1689033600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688947200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688860800\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688774400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688688000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688601600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688515200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688428800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688342400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688256000\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688169600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1688083200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1687996800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687910400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687824000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687737600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687651200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687564800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687478400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687392000\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1687305600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1687219200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1687132800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1687046400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686960000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686873600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1686787200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1686700800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1686614400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686528000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686441600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686355200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686268800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686182400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1686096000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1686009600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685923200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685836800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685750400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685664000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685577600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685491200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685404800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685318400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685232000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685145600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1685059200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684972800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684886400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684800000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684713600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684627200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684540800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684454400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684368000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684281600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684195200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684108800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1684022400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1683936000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1683849600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1683763200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1683676800\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1683590400\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683504000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683417600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683331200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683244800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683158400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1683072000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682985600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682899200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682812800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682726400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682640000\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682553600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682467200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1682380800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1682294400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1682208000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1682121600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1682035200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1681948800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681862400\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681776000\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681689600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681603200\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681516800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681430400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681344000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681257600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681171200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1681084800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680998400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680912000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680825600\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680739200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680652800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680566400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680480000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680393600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680307200\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680220800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680134400\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1680048000\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679961600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679875200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679788800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679702400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679616000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679529600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679443200\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679356800\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679270400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679184000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1679097600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1679011200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678924800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678838400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1678752000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678665600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1678579200\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1678492800\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1678406400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1678320000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678233600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678147200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1678060800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677974400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677888000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677801600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677715200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677628800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677542400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677456000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677369600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677283200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1677196800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1677110400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1677024000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676937600\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676851200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676764800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676678400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676592000\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1676505600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1676419200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1676332800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1676246400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1676160000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1676073600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1675987200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675900800\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675814400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1675728000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675641600\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675555200\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675468800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675382400\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675296000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675209600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1675123200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1675036800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1674950400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674864000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1674777600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674691200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674604800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674518400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674432000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674345600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674259200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674172800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1674086400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1674000000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1673913600\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673827200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1673740800\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673654400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673568000\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673481600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673395200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1673308800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1673222400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1673136000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1673049600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672963200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672876800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672790400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672704000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672617600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672531200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1672444800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672358400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672272000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672185600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672099200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1672012800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671926400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671840000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671753600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671667200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671580800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671494400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671408000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671321600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671235200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671148800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1671062400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670976000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670889600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670803200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670716800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670630400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670544000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1670457600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670371200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1670284800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670198400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670112000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1670025600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669939200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669852800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669766400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669680000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669593600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1669507200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1669420800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1669334400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1669248000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1669161600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1669075200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668988800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668902400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668816000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668729600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668643200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668556800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668470400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668384000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668297600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668211200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668124800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1668038400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667952000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667865600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667779200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667692800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667606400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667520000\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667433600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667347200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667260800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667174400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667088000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1667001600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1666915200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1666828800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1666742400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666656000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666569600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666483200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666396800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666310400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666224000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666137600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1666051200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665964800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665878400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665792000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665705600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665619200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665532800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665446400\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665360000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665273600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665187200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1665100800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1665014400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664928000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664841600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664755200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664668800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664582400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664496000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664409600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664323200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664236800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664150400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1664064000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663977600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663891200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663804800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663718400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663632000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663545600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1663459200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663372800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1663286400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1663200000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1663113600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1663027200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662940800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1662854400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1662768000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662681600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662595200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662508800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662422400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662336000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662249600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662163200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1662076800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1661990400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1661904000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661817600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1661731200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661644800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661558400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661472000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1661385600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1661299200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661212800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661126400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1661040000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660953600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660867200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660780800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660694400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660608000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660521600\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1660435200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660348800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660262400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660176000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660089600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1660003200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659916800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659830400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659744000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659657600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659571200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659484800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659398400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659312000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659225600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659139200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1659052800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658966400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658880000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658793600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658707200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658620800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658534400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658448000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658361600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658275200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1658188800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1658102400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1658016000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657929600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657843200\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657756800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657670400\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657584000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657497600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657411200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657324800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657238400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657152000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1657065600\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656979200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656892800\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656806400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656720000\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656633600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656547200\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656460800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656374400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656288000\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656201600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656115200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1656028800\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655942400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655856000\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655769600\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655683200\"\n		},\n		{\n			\"value\": \"6\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655596800\"\n		},\n		{\n			\"value\": \"6\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655510400\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655424000\"\n		},\n		{\n			\"value\": \"7\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655337600\"\n		},\n		{\n			\"value\": \"7\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655251200\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655164800\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1655078400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654992000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654905600\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654819200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654732800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654646400\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654560000\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654473600\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654387200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654300800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654214400\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654128000\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1654041600\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653955200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653868800\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653782400\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653696000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653609600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653523200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653436800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653350400\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653264000\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653177600\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653091200\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1653004800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652918400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652832000\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652745600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652659200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652572800\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652486400\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652400000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652313600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652227200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652140800\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1652054400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651968000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651881600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651795200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1651708800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651622400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1651536000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1651449600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651363200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651276800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651190400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651104000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1651017600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650931200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1650844800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1650758400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1650672000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650585600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650499200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650412800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650326400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1650240000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650153600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1650067200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1649980800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649894400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1649808000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1649721600\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649635200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649548800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649462400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649376000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1649289600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1649203200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1649116800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1649030400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648944000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648857600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648771200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648684800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1648598400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1648512000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1648425600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648339200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648252800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1648166400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1648080000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647993600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647907200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647820800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647734400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647648000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647561600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1647475200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647388800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647302400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647216000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647129600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1647043200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646956800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1646870400\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646784000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646697600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646611200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646524800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646438400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1646352000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1646265600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1646179200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1646092800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1646006400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1645920000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1645833600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1645747200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1645660800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1645574400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1645488000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1645401600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1645315200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1645228800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1645142400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1645056000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1644969600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644883200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644796800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644710400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644624000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1644537600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1644451200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1644364800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1644278400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644192000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644105600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1644019200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643932800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643846400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1643760000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1643673600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643587200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1643500800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643414400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643328000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643241600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643155200\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1643068800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642982400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642896000\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642809600\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642723200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642636800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642550400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642464000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642377600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642291200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642204800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642118400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1642032000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641945600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641859200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641772800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641686400\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641600000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641513600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641427200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641340800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1641254400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1641168000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1641081600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1640995200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640908800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1640822400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640736000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640649600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640563200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640476800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640390400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640304000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640217600\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640131200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1640044800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639958400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639872000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639785600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639699200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639612800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639526400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639440000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639353600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639267200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639180800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1639094400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1639008000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638921600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1638835200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1638748800\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1638662400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1638576000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638489600\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638403200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638316800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638230400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638144000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1638057600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1637971200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1637884800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1637798400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1637712000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1637625600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1637539200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1637452800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1637366400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1637280000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1637193600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1637107200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1637020800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636934400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636848000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636761600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636675200\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1636588800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636502400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1636416000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636329600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636243200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636156800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1636070400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635984000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1635897600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635811200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635724800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635638400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635552000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635465600\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635379200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635292800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1635206400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635120000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1635033600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634947200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634860800\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1634774400\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1634688000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634601600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1634515200\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1634428800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1634342400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634256000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634169600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1634083200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1633996800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633910400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633824000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633737600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633651200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1633564800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633478400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1633392000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1633305600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1633219200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1633132800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1633046400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1632960000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1632873600\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1632787200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632700800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632614400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632528000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632441600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632355200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1632268800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1632182400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1632096000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1632009600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1631923200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1631836800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1631750400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1631664000\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631577600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631491200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631404800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631318400\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631232000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1631145600\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1631059200\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1630972800\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1630886400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630800000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630713600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630627200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630540800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630454400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630368000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630281600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630195200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1630108800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1630022400\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629936000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629849600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1629763200\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1629676800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1629590400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1629504000\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629417600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629331200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629244800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629158400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1629072000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628985600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1628899200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628812800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628726400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628640000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628553600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628467200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628380800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1628294400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1628208000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1628121600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1628035200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1627948800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1627862400\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1627776000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1627689600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1627603200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1627516800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1627430400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1627344000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1627257600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1627171200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1627084800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626998400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626912000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626825600\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626739200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626652800\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626566400\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626480000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626393600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626307200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626220800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626134400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1626048000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625961600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625875200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625788800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625702400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1625616000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625529600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1625443200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1625356800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625270400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1625184000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1625097600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1625011200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624924800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624838400\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624752000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624665600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1624579200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624492800\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624406400\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624320000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624233600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624147200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1624060800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623974400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1623888000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1623801600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1623715200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1623628800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623542400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1623456000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623369600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623283200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623196800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623110400\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1623024000\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622937600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622851200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1622764800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622678400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622592000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622505600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622419200\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622332800\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622246400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1622160000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1622073600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621987200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621900800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621814400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621728000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621641600\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621555200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621468800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621382400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621296000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1621209600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1621123200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1621036800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1620950400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1620864000\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620777600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620691200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620604800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620518400\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620432000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620345600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620259200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1620172800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620086400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1620000000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1619913600\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1619827200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1619740800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1619654400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1619568000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1619481600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1619395200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1619308800\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1619222400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1619136000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1619049600\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618963200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618876800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618790400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1618704000\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1618617600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1618531200\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1618444800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618358400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618272000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618185600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1618099200\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1618012800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617926400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617840000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617753600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617667200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617580800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617494400\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617408000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617321600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617235200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1617148800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1617062400\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616976000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616889600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616803200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1616716800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616630400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616544000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616457600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616371200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616284800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616198400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616112000\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1616025600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615939200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615852800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1615766400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1615680000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615593600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615507200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615420800\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1615334400\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1615248000\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1615161600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1615075200\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614988800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614902400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614816000\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614729600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614643200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1614556800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1614470400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1614384000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1614297600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614211200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614124800\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1614038400\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613952000\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613865600\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613779200\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613692800\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613606400\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613520000\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613433600\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613347200\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613260800\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613174400\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613088000\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1613001600\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612915200\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612828800\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612742400\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612656000\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612569600\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612483200\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612396800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612310400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612224000\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612137600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1612051200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1611964800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1611878400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611792000\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1611705600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611619200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611532800\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611446400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611360000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1611273600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1611187200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1611100800\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1611014400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610928000\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610841600\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610755200\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610668800\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610582400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610496000\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610409600\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610323200\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610236800\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610150400\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1610064000\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609977600\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609891200\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609804800\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609718400\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609632000\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609545600\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609459200\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609372800\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609286400\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609200000\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609113600\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1609027200\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608940800\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608854400\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608768000\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608681600\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608595200\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608508800\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608422400\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608336000\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608249600\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608163200\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1608076800\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607990400\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607904000\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607817600\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607731200\"\n		},\n		{\n			\"value\": \"89\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607644800\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607558400\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607472000\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607385600\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607299200\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607212800\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607126400\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1607040000\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606953600\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606867200\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606780800\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606694400\"\n		},\n		{\n			\"value\": \"89\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606608000\"\n		},\n		{\n			\"value\": \"87\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606521600\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606435200\"\n		},\n		{\n			\"value\": \"93\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606348800\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606262400\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606176000\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606089600\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1606003200\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605916800\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605830400\"\n		},\n		{\n			\"value\": \"94\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605744000\"\n		},\n		{\n			\"value\": \"91\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605657600\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605571200\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605484800\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605398400\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605312000\"\n		},\n		{\n			\"value\": \"89\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605225600\"\n		},\n		{\n			\"value\": \"87\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605139200\"\n		},\n		{\n			\"value\": \"86\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1605052800\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1604966400\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1604880000\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1604793600\"\n		},\n		{\n			\"value\": \"88\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1604707200\"\n		},\n		{\n			\"value\": \"90\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1604620800\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604534400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604448000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604361600\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604275200\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604188800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604102400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1604016000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603929600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603843200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603756800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603670400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1603584000\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603497600\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603411200\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603324800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603238400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603152000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1603065600\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1602979200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1602892800\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1602806400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1602720000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1602633600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1602547200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1602460800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1602374400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1602288000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1602201600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1602115200\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1602028800\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1601942400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601856000\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601769600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601683200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601596800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601510400\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1601424000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601337600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601251200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1601164800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1601078400\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600992000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600905600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600819200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600732800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600646400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600560000\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600473600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600387200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600300800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600214400\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1600128000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1600041600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599955200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599868800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599782400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599696000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599609600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599523200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599436800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599350400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599264000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1599177600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1599091200\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1599004800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598918400\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598832000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598745600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1598659200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598572800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598486400\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1598400000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1598313600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1598227200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1598140800\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1598054400\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597968000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1597881600\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597795200\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597708800\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597622400\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597536000\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597449600\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597363200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1597276800\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1597190400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597104000\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1597017600\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596931200\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596844800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596758400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596672000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1596585600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1596499200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1596412800\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596326400\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1596240000\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1596153600\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1596067200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1595980800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1595894400\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1595808000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1595721600\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1595635200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1595548800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1595462400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1595376000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1595289600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1595203200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1595116800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1595030400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594944000\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594857600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594771200\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594684800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594598400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594512000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594425600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594339200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594252800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594166400\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1594080000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593993600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593907200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593820800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593734400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593648000\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593561600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593475200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593388800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593302400\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593216000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593129600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1593043200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1592956800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592870400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592784000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592697600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592611200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592524800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592438400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592352000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592265600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592179200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592092800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1592006400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1591920000\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591833600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591747200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591660800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591574400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591488000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591401600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591315200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591228800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1591142400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1591056000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1590969600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1590883200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1590796800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1590710400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590624000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590537600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590451200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590364800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590278400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590192000\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1590105600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1590019200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1589932800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1589846400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1589760000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589673600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589587200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589500800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589414400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589328000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589241600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1589155200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1589068800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1588982400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1588896000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1588809600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588723200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588636800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588550400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588464000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588377600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588291200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588204800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588118400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1588032000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1587945600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587859200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587772800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587686400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587600000\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587513600\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587427200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587340800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587254400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587168000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1587081600\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586995200\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586908800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586822400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586736000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586649600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586563200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586476800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586390400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586304000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586217600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586131200\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1586044800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585958400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585872000\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585785600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585699200\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585612800\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585526400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585440000\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585353600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585267200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585180800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585094400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1585008000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584921600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584835200\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584748800\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584662400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584576000\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584489600\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584403200\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584316800\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584230400\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584144000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1584057600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1583971200\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1583884800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1583798400\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1583712000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583625600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583539200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583452800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583366400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583280000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583193600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583107200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1583020800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582934400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582848000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582761600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582675200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582588800\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582502400\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582416000\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582329600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582243200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1582156800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1582070400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1581984000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1581897600\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581811200\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581724800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581638400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581552000\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581465600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1581379200\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581292800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581206400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581120000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1581033600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580947200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1580860800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580774400\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580688000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580601600\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580515200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580428800\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580342400\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1580256000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1580169600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1580083200\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1579996800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1579910400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1579824000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579737600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579651200\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579564800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579478400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579392000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579305600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579219200\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1579132800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1579046400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1578960000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1578873600\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578787200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1578700800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578614400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578528000\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1578441600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578355200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578268800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578182400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578096000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1578009600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577923200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577836800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577750400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577664000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577577600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577491200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577404800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577318400\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1577232000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1577145600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1577059200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576972800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576886400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576800000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576713600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576627200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576540800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576454400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576368000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1576281600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576195200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576108800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1576022400\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575936000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575849600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575763200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575676800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575590400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1575504000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1575417600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575331200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575244800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1575158400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1575072000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574985600\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574899200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574812800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574726400\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574640000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574553600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574467200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1574380800\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574294400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574208000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574121600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1574035200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573948800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573862400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573776000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573689600\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573603200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573516800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573430400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573344000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573257600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1573171200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1573084800\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572998400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572912000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572825600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1572739200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572652800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572566400\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572480000\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572393600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572307200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572220800\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572134400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1572048000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1571961600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1571875200\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571788800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571702400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571616000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571529600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571443200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571356800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571270400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571184000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571097600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1571011200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570924800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570838400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570752000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570665600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570579200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570492800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570406400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570320000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570233600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570147200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1570060800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569974400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569888000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569801600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569715200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569628800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1569542400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1569456000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1569369600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569283200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569196800\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569110400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1569024000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568937600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568851200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568764800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568678400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568592000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568505600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568419200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568332800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568246400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568160000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1568073600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567987200\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567900800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567814400\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567728000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567641600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567555200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567468800\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1567382400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1567296000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1567209600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1567123200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1567036800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566950400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566864000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566777600\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566691200\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566604800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566518400\"\n		},\n		{\n			\"value\": \"5\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1566432000\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1566345600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566259200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1566172800\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1566086400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1566000000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1565913600\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1565827200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1565740800\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1565654400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1565568000\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1565481600\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1565395200\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1565308800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1565222400\"\n		},\n		{\n			\"value\": \"45\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1565136000\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1565049600\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1564963200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1564876800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1564790400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1564704000\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1564617600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1564531200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1564444800\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1564358400\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1564272000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1564185600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1564099200\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1564012800\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1563926400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563840000\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563753600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563667200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563580800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563494400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563408000\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1563321600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1563235200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1563148800\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1563062400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562976000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1562889600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562803200\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1562716800\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1562630400\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562544000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562457600\"\n		},\n		{\n			\"value\": \"72\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562371200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562284800\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1562198400\"\n		},\n		{\n			\"value\": \"79\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1562112000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1562025600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1561939200\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561852800\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1561766400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1561680000\"\n		},\n		{\n			\"value\": \"92\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561593600\"\n		},\n		{\n			\"value\": \"95\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561507200\"\n		},\n		{\n			\"value\": \"87\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561420800\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561334400\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561248000\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561161600\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1561075200\"\n		},\n		{\n			\"value\": \"81\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1560988800\"\n		},\n		{\n			\"value\": \"82\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1560902400\"\n		},\n		{\n			\"value\": \"83\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1560816000\"\n		},\n		{\n			\"value\": \"84\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1560729600\"\n		},\n		{\n			\"value\": \"80\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1560643200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560556800\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560470400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560384000\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560297600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560211200\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1560124800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1560038400\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559952000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1559865600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1559779200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1559692800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1559606400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559520000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559433600\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559347200\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559260800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559174400\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559088000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1559001600\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558915200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558828800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558742400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558656000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558569600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558483200\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558396800\"\n		},\n		{\n			\"value\": \"73\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558310400\"\n		},\n		{\n			\"value\": \"70\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558224000\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558137600\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1558051200\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557964800\"\n		},\n		{\n			\"value\": \"77\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1557878400\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1557792000\"\n		},\n		{\n			\"value\": \"78\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1557705600\"\n		},\n		{\n			\"value\": \"75\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557619200\"\n		},\n		{\n			\"value\": \"76\",\n			\"value_classification\": \"Extreme Greed\",\n			\"timestamp\": \"1557532800\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557446400\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557360000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557273600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557187200\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557100800\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1557014400\"\n		},\n		{\n			\"value\": \"66\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1556928000\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1556841600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1556755200\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1556668800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1556582400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1556496000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1556409600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1556323200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1556236800\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1556150400\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1556064000\"\n		},\n		{\n			\"value\": \"68\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555977600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555891200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555804800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555718400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555632000\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555545600\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555459200\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1555372800\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555286400\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1555200000\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1555113600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1555027200\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554940800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554854400\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554768000\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554681600\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554595200\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554508800\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554422400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554336000\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554249600\"\n		},\n		{\n			\"value\": \"60\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554163200\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1554076800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1553990400\"\n		},\n		{\n			\"value\": \"57\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1553904000\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1553817600\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1553731200\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1553644800\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1553558400\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1553472000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1553385600\"\n		},\n		{\n			\"value\": \"50\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1553299200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1553212800\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1553126400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1553040000\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552953600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552867200\"\n		},\n		{\n			\"value\": \"58\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552780800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1552694400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552608000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552521600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1552435200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552348800\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552262400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552176000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1552089600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1552003200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1551916800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551830400\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551744000\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551657600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551571200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551484800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551398400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551312000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551225600\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1551139200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1551052800\"\n		},\n		{\n			\"value\": \"69\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550966400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550880000\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550793600\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550707200\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550620800\"\n		},\n		{\n			\"value\": \"65\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550534400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1550448000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1550361600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1550275200\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1550188800\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1550102400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1550016000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549929600\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549843200\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549756800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549670400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549584000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1549497600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1549411200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1549324800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1549238400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1549152000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1549065600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1548979200\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1548892800\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1548806400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1548720000\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548633600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548547200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548460800\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548374400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548288000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548201600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548115200\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1548028800\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547942400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547856000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547769600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547683200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1547596800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547510400\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1547424000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1547337600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1547251200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1547164800\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1547078400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546992000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546905600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546819200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546732800\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546646400\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1546560000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546473600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546387200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1546300800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1546214400\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1546128000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1546041600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1545955200\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545868800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545782400\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545696000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1545609600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545523200\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545436800\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545350400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1545264000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1545177600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1545091200\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1545004800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544918400\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544832000\"\n		},\n		{\n			\"value\": \"10\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544745600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544659200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544572800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544486400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544400000\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544313600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544227200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544140800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1544054400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543968000\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543881600\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543795200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543708800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543622400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543536000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543449600\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543363200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543276800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543190400\"\n		},\n		{\n			\"value\": \"9\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543104000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1543017600\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542931200\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542844800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542758400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542672000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1542585600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1542499200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542412800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1542326400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1542240000\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1542153600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1542067200\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541980800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541894400\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541808000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541721600\"\n		},\n		{\n			\"value\": \"51\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541635200\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1541548800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541462400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541376000\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541289600\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541203200\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541116800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1541030400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540944000\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540857600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540771200\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540684800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540598400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540512000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1540425600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1540339200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1540252800\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1540166400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1540080000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539993600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539907200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1539820800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539734400\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539648000\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539561600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539475200\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539388800\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539302400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1539216000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1539129600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1539043200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538956800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538870400\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538784000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538697600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538611200\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538524800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538438400\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538352000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538265600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538179200\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538092800\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1538006400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537920000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537833600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537747200\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537660800\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537574400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537488000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1537401600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1537315200\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1537228800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1537142400\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1537056000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536969600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536883200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536796800\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536710400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536624000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536537600\"\n		},\n		{\n			\"value\": \"13\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536451200\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536364800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536278400\"\n		},\n		{\n			\"value\": \"14\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536192000\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1536105600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1536019200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535932800\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535846400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535760000\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535673600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535587200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535500800\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535414400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535328000\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535241600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535155200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1535068800\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534982400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534896000\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534809600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1534723200\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1534636800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534550400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534464000\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534377600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534291200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534204800\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534118400\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1534032000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533945600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533859200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533772800\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533686400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533600000\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533513600\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1533427200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1533340800\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1533254400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1533168000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1533081600\"\n		},\n		{\n			\"value\": \"48\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532995200\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532908800\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532822400\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532736000\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532649600\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532563200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532476800\"\n		},\n		{\n			\"value\": \"49\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532390400\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1532304000\"\n		},\n		{\n			\"value\": \"46\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1532217600\"\n		},\n		{\n			\"value\": \"43\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1532131200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1532044800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531958400\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531872000\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531785600\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531699200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531612800\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531526400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531440000\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531353600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531267200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531180800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531094400\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1531008000\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530921600\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530835200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530748800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530662400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530576000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530489600\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1530403200\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1530316800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1530230400\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1530144000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1530057600\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529971200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529884800\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529798400\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529712000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529625600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529539200\"\n		},\n		{\n			\"value\": \"34\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529452800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529366400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529280000\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529193600\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1529107200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1529020800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1528934400\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1528848000\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1528761600\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1528675200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1528588800\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528502400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528416000\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528329600\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528243200\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528156800\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1528070400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1527984000\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1527897600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527811200\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527724800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1527638400\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527552000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527465600\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527379200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527292800\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1527206400\"\n		},\n		{\n			\"value\": \"27\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1527120000\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1527033600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526947200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526860800\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526774400\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526688000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526601600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526515200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526428800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526342400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526256000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526169600\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1526083200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1525996800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525910400\"\n		},\n		{\n			\"value\": \"53\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1525824000\"\n		},\n		{\n			\"value\": \"62\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525737600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525651200\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525564800\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525478400\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525392000\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525305600\"\n		},\n		{\n			\"value\": \"52\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1525219200\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525132800\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1525046400\"\n		},\n		{\n			\"value\": \"61\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1524960000\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1524873600\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1524787200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1524700800\"\n		},\n		{\n			\"value\": \"64\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1524614400\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1524528000\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1524441600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1524355200\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1524268800\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1524182400\"\n		},\n		{\n			\"value\": \"25\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1524096000\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1524009600\"\n		},\n		{\n			\"value\": \"26\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1523923200\"\n		},\n		{\n			\"value\": \"23\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523577600\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523491200\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523404800\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523318400\"\n		},\n		{\n			\"value\": \"21\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523232000\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523145600\"\n		},\n		{\n			\"value\": \"20\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1523059200\"\n		},\n		{\n			\"value\": \"19\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522972800\"\n		},\n		{\n			\"value\": \"17\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522886400\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522800000\"\n		},\n		{\n			\"value\": \"22\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522713600\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522627200\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522540800\"\n		},\n		{\n			\"value\": \"16\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522454400\"\n		},\n		{\n			\"value\": \"12\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522368000\"\n		},\n		{\n			\"value\": \"18\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522281600\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522195200\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1522108800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1522022400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521936000\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521849600\"\n		},\n		{\n			\"value\": \"28\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521763200\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521676800\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521590400\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521504000\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521417600\"\n		},\n		{\n			\"value\": \"29\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521331200\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521244800\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521158400\"\n		},\n		{\n			\"value\": \"32\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1521072000\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520985600\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520899200\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520812800\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520726400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520640000\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520553600\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520467200\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520380800\"\n		},\n		{\n			\"value\": \"59\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1520294400\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1520208000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1520121600\"\n		},\n		{\n			\"value\": \"56\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1520035200\"\n		},\n		{\n			\"value\": \"47\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1519948800\"\n		},\n		{\n			\"value\": \"38\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519862400\"\n		},\n		{\n			\"value\": \"41\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519776000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519689600\"\n		},\n		{\n			\"value\": \"37\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519603200\"\n		},\n		{\n			\"value\": \"33\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519516800\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519430400\"\n		},\n		{\n			\"value\": \"39\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519344000\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1519257600\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1519171200\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1519084800\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518998400\"\n		},\n		{\n			\"value\": \"63\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518912000\"\n		},\n		{\n			\"value\": \"74\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518825600\"\n		},\n		{\n			\"value\": \"67\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518739200\"\n		},\n		{\n			\"value\": \"71\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518652800\"\n		},\n		{\n			\"value\": \"55\",\n			\"value_classification\": \"Greed\",\n			\"timestamp\": \"1518566400\"\n		},\n		{\n			\"value\": \"35\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1518480000\"\n		},\n		{\n			\"value\": \"42\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1518393600\"\n		},\n		{\n			\"value\": \"31\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1518307200\"\n		},\n		{\n			\"value\": \"54\",\n			\"value_classification\": \"Neutral\",\n			\"timestamp\": \"1518220800\"\n		},\n		{\n			\"value\": \"44\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1518134400\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1518048000\"\n		},\n		{\n			\"value\": \"36\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1517961600\"\n		},\n		{\n			\"value\": \"8\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1517875200\"\n		},\n		{\n			\"value\": \"11\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1517788800\"\n		},\n		{\n			\"value\": \"24\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1517702400\"\n		},\n		{\n			\"value\": \"40\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1517616000\"\n		},\n		{\n			\"value\": \"15\",\n			\"value_classification\": \"Extreme Fear\",\n			\"timestamp\": \"1517529600\"\n		},\n		{\n			\"value\": \"30\",\n			\"value_classification\": \"Fear\",\n			\"timestamp\": \"1517443200\"\n		}\n	],\n	\"metadata\": {\n		\"error\": null\n	}\n}"
		};
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/bitcoin-public/BitcoinPublicGauge.tsx
/** Local frozen admission only. The display clock never reloads the supply. */
function BitcoinPublicGauge({ load = loadFrozenBitcoinState } = {}) {
	const [state, setState] = (0, import_react$3.useState)(empty);
	const [clock, setClock] = (0, import_react$3.useState)(() => (/* @__PURE__ */ new Date()).toISOString());
	const admitted = (0, import_react$3.useRef)(state);
	(0, import_react$3.useEffect)(() => {
		let active = true;
		const previous = admitted.current;
		const commit = (candidate) => {
			if (!active) return;
			const next = candidate.error ? {
				release: previous.release,
				error: candidate.error
			} : candidate;
			admitted.current = next;
			setState(next);
		};
		(async () => {
			try {
				const candidate = await load(previous);
				commit(candidate);
			} catch (error) {
				commit({
					release: previous.release,
					error: error instanceof Error ? error.message : "bitcoin-supply-failed"
				});
			}
		})();
		return () => {
			active = false;
		};
	}, [load]);
	(0, import_react$3.useEffect)(() => {
		const timer = globalThis.setInterval(() => setClock((/* @__PURE__ */ new Date()).toISOString()), 6e4);
		return () => globalThis.clearInterval(timer);
	}, []);
	const p = bitcoinProps(state, clock);
	const history = p.quote ? loadMetricHistory("bitcoin") : null;
	const [historyOpen, setHistoryOpen] = (0, import_react$3.useState)(false), historyOpener = (0, import_react$3.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
		className: "public-market-gauge bitcoin-public-gauge",
		"data-supply-mode": "frozen-local",
		"data-has-quote": !!p.quote,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("div", {
				className: "bitcoin-public-reading",
				"data-source-asof": p.quote?.asOf,
				children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(SentimentDial, {
					showState: false,
					value: p.quote?.value ?? null,
					label: p.title
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("h2", { children: history ? /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("button", {
					type: "button",
					className: "market-gauge-history-name",
					"aria-haspopup": "dialog",
					"aria-label": `${p.title} 상세 추이 열기`,
					onClick: (event) => {
						historyOpener.current = event.currentTarget;
						setHistoryOpen(true);
					},
					children: p.title
				}) : p.title }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(MarketDataHelp, {
					floating: true,
					compact: true,
					expandedMaxWidthPx: 280,
					receiptPlacement: "always",
					sourcePlacement: "inline",
					clockPlacement: "expanded",
					label: p.title,
					brief: /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(import_jsx_runtime$3.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("a", {
						href: p.attribution.href,
						target: "_blank",
						rel: "noopener noreferrer",
						referrerPolicy: "no-referrer",
						style: { textDecoration: "underline" },
						children: "Alternative.me"
					}), "가 제공하는 비트코인 공포·탐욕 지수입니다."] }),
					asOf: p.quote?.asOf,
					receivedAt: p.receivedAt,
					sourceUrl: p.attribution.href,
					sourceLabel: "Alternative.me 원문",
					basisLabel: "표시 점수 기준",
					lead: /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(import_jsx_runtime$3.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", { children: ["보관값: ", p.quote ? FEAR_LABELS[p.quote.classification] : "미확인"] }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("small", { children: p.quote ? p.error ? "공급 확인 실패 · 이전 성공 고정본 유지" : p.stale ? "이전 고정 관측값 · 실시간 아님" : "고정 보관값 · 실시간 아님" : p.error ? "공급 확인 실패 · 수치 미확인" : "고정 자료 확인 중 · 수치 미확인" })] }),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(BitcoinFearGreedEducation, {}),
						/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "고정 보관값으로 자동 갱신·실시간 공급이 아닙니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "평균은 별도 보관 이력 기준입니다. 현재 점수를 이력에 추가하거나 결측일을 채우지 않습니다." }),
						p.error && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", { children: ["자료 확인 상세: ", p.error] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(GaugeHistoryAverages, {
				label: p.title,
				history
			}),
			p.quote && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
				className: "bitcoin-public-attribution",
				children: "Alternative.me"
			}),
			!p.quote && !p.error && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
				role: "status",
				children: "고정 자료 확인 중 · 수치 미확인"
			}),
			p.error && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", {
				role: "alert",
				children: ["공급 확인 실패", p.quote ? " · 이전 성공 고정본 유지" : " · 수치 미확인"]
			}),
			historyOpen && history && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(MetricHistoryDetail, {
				label: p.title,
				history,
				onClose: () => {
					setHistoryOpen(false);
					if (historyOpener.current?.isConnected && !historyOpener.current.disabled) historyOpener.current.focus({ preventScroll: true });
				}
			})
		]
	});
}
var import_react$3, import_jsx_runtime$3, empty;
function init_BitcoinPublicGauge() {
	return (init_BitcoinPublicGauge = __esmMin((() => {
		import_react$3 = require_react();
		init_SentimentDial();
		init_BitcoinFearGreedEducation();
		init_fearGreed();
		init_MarketDataHelp();
		init_adapter();
		init_frozen();
		init_BitcoinPublicGauge$1();
		init_GaugeHistoryAverages();
		init_metricHistoryRead();
		init_MetricHistoryDetail();
		import_jsx_runtime$3 = require_jsx_runtime();
		empty = {
			release: null,
			error: null
		};
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/MarketOverview.tsx
/** These three overview indicators always stay above the selected market tab. */
function MarketOverview(_props = {}) {
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("section", {
		className: "public-market-overview",
		"aria-label": "시장 심리 요약",
		children: [[{
			id: "cnn",
			label: "CNN 공포·탐욕",
			source: "https://www.cnn.com/markets/fear-and-greed",
			meaning: "주가·거래량 등 7개 지표로 미국 주식시장의 투자심리를 나타냅니다."
		}, {
			id: "vix",
			label: "VIX",
			source: "https://www.cboe.com/tradable_products/vix/vix_historical_data/",
			meaning: "S&P 500 옵션 가격에 반영된 향후 30일 예상 변동성입니다."
		}].map((metric) => metric.id === "cnn" && _props.cnnView !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(import_react$2.Fragment, { children: _props.cnnView }, metric.id) : metric.id === "vix" && _props.vixView !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(import_react$2.Fragment, { children: _props.vixView }, metric.id) : /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("div", {
			className: "public-market-gauge",
			"data-source": "unconnected-overview",
			children: [
				metric.id === "vix" ? /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(VolatilityDial, {
					showState: false,
					value: null,
					label: metric.label
				}) : /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(SentimentDial, {
					showState: false,
					value: null,
					label: metric.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("header", {
					className: "public-reference-heading-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("h2", { children: metric.label }), /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)(MarketDataHelp, {
						floating: true,
						compact: true,
						label: metric.label,
						brief: metric.meaning,
						sourceUrl: metric.source,
						sourceLabel: metric.id === "cnn" ? "CNN 원문" : "Cboe 원문",
						basisLabel: "표시값 기준",
						lead: /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("p", { children: "미연결 · 현재 표시값·기준시각 미확인" }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(MarketMetricNote, {
							meaning: metric.meaning,
							source: metric.source
						}), /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("p", { children: "이 기본 화면에는 현재 관측값이 연결되지 않았습니다. 설명의 기관이나 링크를 근거로 점수·기준시각·평균을 만들지 않습니다." })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(GaugeHistoryAverages, {
					label: metric.label,
					history: null
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("p", {
					className: "public-market-status",
					children: "미연결"
				})
			]
		}, metric.id)), _props.bitcoinView ?? /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(BitcoinPublicGauge, {})]
	});
}
var import_react$2, import_jsx_runtime$2;
function init_MarketOverview() {
	return (init_MarketOverview = __esmMin((() => {
		import_react$2 = require_react();
		init_gauge_layout();
		init_SentimentDial();
		init_MarketDataHelp();
		init_MarketMetricNote();
		init_BitcoinPublicGauge();
		init_GaugeHistoryAverages();
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-disclosures/public-disclosures.css
function init_public_disclosures() {
	return (init_public_disclosures = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-disclosures/public-disclosures.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-disclosures/PublicDisclosures.tsx
function object(value, keys) {
	if (!value || typeof value !== "object" || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw Error("disclosure object");
	const d = Object.getOwnPropertyDescriptors(value), own = Reflect.ownKeys(d);
	if (own.length !== keys.length || own.some((k) => typeof k !== "string" || !keys.includes(k)) || keys.some((k) => !d[k] || !("value" in d[k]))) throw Error("disclosure fields");
	return value;
}
function array(value, max) {
	if (!Array.isArray(value) || value.length > max) throw Error("disclosure array");
	const d = Object.getOwnPropertyDescriptors(value);
	if (Reflect.ownKeys(d).length !== value.length + 1 || Array.from({ length: value.length }, (_, i) => String(i)).some((k) => !d[k] || !("value" in d[k]))) throw Error("disclosure dense array");
	return value;
}
/** Offline official-page-confirmed selection, not a period query or upstream API response. */
function decodeDisclosures(value, now = (/* @__PURE__ */ new Date()).toISOString()) {
	const r = object(value, [
		"version",
		"dataset",
		"license",
		"transport",
		"start",
		"end",
		"confirmationBatchCompletedAt",
		"selectionComplete",
		"correctionsVerified",
		"reportingPeriodsVerified",
		"totals",
		"records"
	]);
	if (r.version !== 2 || r.dataset !== "3075133" || r.license !== "KOGL-1" || r.transport !== "official-page-confirmation" || r.selectionComplete !== false || r.correctionsVerified !== false || r.reportingPeriodsVerified !== false || !day(r.start) || !day(r.end) || r.start > r.end) throw Error("disclosure scope");
	const t = [r.confirmationBatchCompletedAt];
	if (t.some((x) => typeof x !== "string" || !/^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,9})?(?:Z|\+00:00)$/.test(x) || !day(x.slice(0, 10)) || !Number.isFinite(Date.parse(x)))) throw Error("disclosure observation");
	if (!Number.isFinite(Date.parse(now)) || Date.parse(t[0]) > Date.parse(now)) throw Error("disclosure observation order");
	const observedDay = new Date(Date.parse(t[0]) + 324e5).toISOString().slice(0, 10);
	if (r.end > observedDay) throw Error("disclosure future query scope");
	const totals = object(r.totals, Object.keys(companies));
	if (Object.values(totals).some((x) => typeof x !== "number" || !Number.isInteger(x) || x < 0 || x > 100)) throw Error("disclosure total");
	if (r.start !== confirmedStart || r.end !== confirmedEnd || r.confirmationBatchCompletedAt !== confirmedBatch) throw Error("disclosure fixed scope");
	const rows = array(r.records, 200), seen = /* @__PURE__ */ new Set(), counts = {
		"005930": 0,
		"005380": 0
	};
	for (const row of rows) {
		const p = object(row, [
			"stockCode",
			"company",
			"title",
			"receiptNo",
			"date"
		]);
		if (typeof p.stockCode !== "string" || !Object.hasOwn(companies, p.stockCode) || p.company !== companies[p.stockCode] || typeof p.title !== "string" || !p.title.trim() || p.title.length > 300 || typeof p.receiptNo !== "string" || !/^\d{14}$/.test(p.receiptNo) || !day(p.date) || p.date < r.start || p.date > r.end || p.date > observedDay || p.date.replaceAll("-", "") !== p.receiptNo.slice(0, 8) || seen.has(p.receiptNo)) throw Error("disclosure receipt");
		const confirmed = confirmedRows.get(p.receiptNo);
		if (!confirmed || confirmed.stockCode !== p.stockCode || confirmed.company !== p.company || confirmed.title !== p.title || confirmed.date !== p.date) throw Error("disclosure unconfirmed receipt");
		seen.add(p.receiptNo);
		counts[p.stockCode]++;
	}
	if (rows.length !== 13 || confirmedRows.size !== 13 || Object.keys(companies).some((k) => counts[k] !== totals[k])) throw Error("disclosure incomplete");
	return value;
}
function PublicDisclosures({ release = release_default }) {
	const [sourceDetailsOpen, setSourceDetailsOpen] = (0, import_react$1.useState)(false), sourceDetailsId = (0, import_react$1.useId)();
	let r;
	try {
		r = decodeDisclosures(release);
	} catch {
		return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
			className: "public-disclosures",
			"aria-label": "공시 접수 목록",
			children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("h2", { children: "공시" }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				role: "alert",
				children: "공시 목록 확인 필요 · 대체 자료 없음"
			})]
		});
	}
	const receipts = readDisclosureReceipts();
	const receivedCount = receipts.filter((row) => row.receivedAt !== null).length;
	const receiptTimes = new Map(receipts.map((row) => [row.receiptNo, row.receivedAt]));
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
		className: "public-disclosures",
		"aria-label": "공시 접수 목록",
		"data-disclosures-mode": "offline-official-page-confirmed",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("h2", { children: "공시" }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(WidgetMetricHelp, {
					floating: true,
					maxWidthPx: 280,
					label: "공시 출처·범위",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
						"선택한 공시의 보관 목록입니다.",
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
						"전체 공시·정정은 DART에서 확인하세요."
					] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "출처: 금융감독원 DART · 비실시간" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
				type: "button",
				className: "market-help-more",
				"aria-expanded": sourceDetailsOpen,
				"aria-controls": sourceDetailsId,
				onClick: () => setSourceDetailsOpen((value) => !value),
				children: sourceDetailsOpen ? "자료 안내 닫기" : "자료 안내"
			}),
			sourceDetailsOpen && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
				id: sourceDetailsId,
				"aria-label": "공시 자료 안내",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("h3", { children: "공시 자료 안내" }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "market-source",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
							r.start.slice(0, 4),
							"년 금융감독원 OpenDART 「금융감독원_공시정보_공시검색」 최소 공시 metadata 발췌·정규화 · ",
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
								href: "https://www.data.go.kr/data/3075133/openapi.do",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "공식 데이터셋 3075133"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
								href: "https://www.kogl.or.kr/info/licenseType1.do",
								target: "_blank",
								rel: "noopener noreferrer",
								children: "공공누리 제1유형 · 출처표시"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "정정·철회 상태와 보고 대상기간은 미확인입니다. 접수일은 실적 대상기간이나 행사일이 아닙니다. 각 DART 원문에서 확인하세요." }),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
							"공식 DART 페이지의 회사·제목·접수일을 독립 확인한 선택한 13건입니다. 확인 배치 종료: ",
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
								dateTime: r.confirmationBatchCompletedAt,
								children: r.confirmationBatchCompletedAt
							}),
							". 개별 HTTP 수신 ",
							receivedCount,
							"건 · 미확인 ",
							r.records.length - receivedCount,
							"건. 개별 시각은 보관 원문 응답 완료 시각이며 확인 배치 종료·원천 발표 시각과 별개입니다. 이 고정 자료는 API를 사용하지 않으며 무키 API 제공을 뜻하지 않습니다. 실시간·자동 갱신 아님."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "두 회사의 현재 확인된 고정 선택목록이며 전체기간 접수목록 아님. 페이지 접근 성공은 재사용 허가가 아닙니다. 저작권 근거는 위 데이터셋의 최소 목록 metadata 범위에 한정합니다. 공시 전문·첨부의 재배포 허가를 뜻하지 않습니다. 금융감독원이 StockPin을 후원·보증하지 않으며 공시정보의 정확성·완전성을 보장하지 않습니다." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
				className: "market-fx-caption",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
						dateTime: r.start,
						children: r.start
					}),
					"–",
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
						dateTime: r.end,
						children: r.end
					}),
					" · 선택한 13건 · 전체기간 접수목록 아님 · 정정 상태 미확인 · 고정 목록 · 개별 HTTP 수신 ",
					receivedCount,
					"건 · 미확인 ",
					r.records.length - receivedCount,
					"건"
				]
			}),
			Object.entries(companies).map(([code, name]) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
				className: "public-disclosure-company",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("h3", { children: [
					name,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: [r.totals[code], "건"] })
				] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("ul", { children: r.records.filter((p) => p.stockCode === code).map((p) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
					dateTime: p.date,
					children: p.date
				}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("a", {
					href: `https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${p.receiptNo}`,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-label": `${name} · ${p.date} · ${p.title} · 접수번호 ${p.receiptNo}`,
					children: [
						p.title,
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("small", { children: p.receiptNo }),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("small", { children: receiptTimes.get(p.receiptNo) ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: ["원문 HTTP 수신 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
							dateTime: receiptTimes.get(p.receiptNo),
							children: receiptTimes.get(p.receiptNo)
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "개별 HTTP 수신 미확인" }) })
					]
				})] }, p.receiptNo)) })]
			}, code))
		]
	});
}
var import_react$1, import_jsx_runtime$1, companies, confirmedRows, confirmedBatch, confirmedStart, confirmedEnd, day;
function init_PublicDisclosures() {
	return (init_PublicDisclosures = __esmMin((() => {
		init_release();
		init_receiptReader();
		import_react$1 = require_react();
		init_WidgetMetricHelp();
		init_public_disclosures();
		import_jsx_runtime$1 = require_jsx_runtime();
		companies = {
			"005930": "삼성전자",
			"005380": "현대자동차"
		};
		confirmedRows = new Map(release_default.records.map((row) => [row.receiptNo, Object.freeze({ ...row })]));
		confirmedBatch = release_default.confirmationBatchCompletedAt;
		confirmedStart = release_default.start;
		confirmedEnd = release_default.end;
		day = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v + "T00:00:00Z")) && (/* @__PURE__ */ new Date(v + "T00:00:00Z")).toISOString().slice(0, 10) === v;
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/PublicReferenceMarket.tsx
function referenceGeometry(points, width, height, sourceObservationDates) {
	const validDate = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
	let sourceOrder = null;
	if (Array.isArray(sourceObservationDates) && sourceObservationDates.length > 0) {
		const dates = [];
		for (let i = 0; i < sourceObservationDates.length; i++) {
			const descriptor = Object.getOwnPropertyDescriptor(sourceObservationDates, String(i));
			if (!descriptor || !("value" in descriptor) || !validDate(descriptor.value) || i > 0 && descriptor.value <= dates[i - 1]) break;
			dates.push(descriptor.value);
		}
		if (dates.length === sourceObservationDates.length && Reflect.ownKeys(sourceObservationDates).length === dates.length + 1) {
			const order = new Map(dates.map((d, i) => [d, i]));
			if (points.every((p, i) => order.has(p.date) && (i === 0 || p.date > points[i - 1].date))) sourceOrder = order;
		}
	}
	const values = points.map((p) => p.value), min = Math.min(...values), max = Math.max(...values);
	const start = points[0] ? Date.parse(points[0].date) : 0, end = points.at(-1) ? Date.parse(points.at(-1).date) : 0;
	const dots = points.map((p) => ({
		...p,
		x: 4 + (end === start ? .5 : (Date.parse(p.date) - start) / (end - start)) * (width - 8),
		y: 4 + (max === min ? .5 : (max - p.value) / (max - min)) * (height - 8)
	}));
	const segments = [];
	dots.forEach((p, i) => {
		const previous = dots[i - 1], gap = previous ? Date.parse(p.date) - Date.parse(previous.date) : NaN;
		if (!(previous && (sourceOrder ? sourceOrder.get(p.date) === sourceOrder.get(previous.date) + 1 : gap > 0 && gap <= 864e5))) segments.push([]);
		segments.at(-1).push(`${p.x},${p.y}`);
	});
	return {
		dots,
		segments: segments.filter((s) => s.length > 1).map((s) => s.join(" ")),
		min,
		max
	};
}
function referenceObservationDates(release) {
	return [...new Set([...release.history?.observations ?? [], ...release.daily.observations].map((p) => p.date))].sort();
}
function UnconnectedIndices({ interest, onlyInterest = false }) {
	const [region, setRegion] = (0, import_react.useState)("all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "public-market-indices",
		"aria-label": "시장 지수",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "public-reference-heading-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "지수" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketRegionIndexGroups, {
			region,
			onRegionChange: setRegion,
			interest,
			onlyInterest
		})]
	});
}
/** Host must choose this instead of the native/demo MarketPage, never alongside it. */
function PublicReferenceMarket({ release, heatmapView, treasuryView, indexView, active = true, bitcoinView, vixView, cnnView }) {
	const fxIds = PUBLIC_REFERENCE_PAIRS.map((p) => p.id);
	const interests = useMarketWatchlist([
		...fxIds,
		...MARKET_INDEX_ITEMS.map((p) => p.id),
		...TREASURY_INTEREST_IDS,
		...JAPAN_TREASURY_INTEREST_IDS,
		...KOREA_TREASURY_INTEREST_IDS,
		...FRANCE_TREASURY_INTEREST_IDS,
		...CHINA_TREASURY_INTEREST_IDS,
		...COMMODITY_INTEREST_IDS,
		"cnn",
		"vix",
		"bitcoin"
	], fxIds);
	const interestFilter = (0, import_react.useRef)(null), retiredFocus = (0, import_react.useRef)(null);
	const toggleInterest = (id) => {
		if (onlyInterest && typeof document !== "undefined") retiredFocus.current = document.activeElement;
		interests.interest.onToggle(id);
	};
	(0, import_react.useLayoutEffect)(() => {
		const old = retiredFocus.current;
		retiredFocus.current = null;
		if (old && !old.isConnected && old.ownerDocument.activeElement === old.ownerDocument.body) interestFilter.current?.focus({ preventScroll: true });
	}, [interests.snapshot]);
	const interest = {
		ids: interests.snapshot.ids.filter((id) => ![
			"cnn",
			"vix",
			"bitcoin"
		].includes(id)),
		onToggle: toggleInterest
	};
	const marketTabs = [
		["watchlist", "관심"],
		...baseMarketTabs,
		...heatmapView ? [["heatmap", "히트맵"]] : [],
		["disclosures", "공시"]
	];
	const [detail, setDetail] = (0, import_react.useState)(null), opener = (0, import_react.useRef)(null);
	const [requestedTab, setTab] = (0, import_react.useState)("indices"), tabId = (0, import_react.useId)();
	const tab = requestedTab === "heatmap" && !heatmapView ? "indices" : requestedTab;
	const onlyInterest = tab === "watchlist";
	const renderTreasury = () => typeof treasuryView === "function" ? treasuryView({
		interest,
		onlyInterest
	}) : onlyInterest && treasuryView != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "status",
		children: "이 채권 보기의 관심 필터는 미지원입니다."
	}) : treasuryView ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicTreasuryCurve, {
		interest,
		onlyInterest
	});
	const select = (next) => {
		setDetail(null);
		setTab(next);
	};
	let r = null;
	try {
		r = decodePublicReferenceRelease(release);
	} catch {}
	const rows = r ? PUBLIC_REFERENCE_PAIRS.map((p) => {
		const v = projectPublicReference(r, p.id, "90d");
		const averages = ["3m", "7d"].map((period) => rateWindowAverage(r, p.id, period, p.id === "jpykrw100" ? 4 : p.quote === "KRW" ? 0 : 2));
		const window = averages[0];
		const points = (r.history?.observations ?? r.daily.observations).filter((o) => o.date >= window.start && o.date <= window.end).flatMap((o) => {
			const base = p.base === "EUR" ? 1 : Number(o.rates[p.base]), quote = Number(o.rates[p.quote]);
			return Number.isFinite(base) && base > 0 && Number.isFinite(quote) ? [{
				date: o.date,
				value: quote / base * (p.id === "jpykrw100" ? 1 : p.amount)
			}] : [];
		});
		const chart = referenceGeometry(points, 96, 32, referenceObservationDates(r));
		const averageLines = averages.flatMap((w) => {
			const value = w.plotValue ?? Number(w.display?.replaceAll(",", ""));
			if (w.status !== "observations" || !Number.isFinite(value) || !points.length) return [];
			const y = chart.max === chart.min ? 16 : 4 + (chart.max - Math.max(chart.min, Math.min(chart.max, value))) / (chart.max - chart.min) * 24;
			return [{
				period: w.period,
				y
			}];
		});
		return {
			id: p.id,
			label: p.label,
			baseAmount: 1,
			value: v.value === null ? "—" : referenceCurrentValue(v.value, p.id === "jpykrw100" ? 4 : p.quote === "KRW" ? 0 : 2),
			valueTitle: v.value === null ? "미제공" : `${p.id === "jpykrw100" ? 1 : p.amount} ${p.base} = ${v.value} ${p.quote}`,
			unit: p.unit,
			segments: chart.segments,
			trendTitle: `${window.start}–${window.end} · 달력 3개월 · 실제 ${points.length}개 일별 관측 · 원천 관측값을 이은 선 · 보간 없음${averageLines.some((line) => line.period === "3m") ? " · 기본 가로 점선: 달력 3개월 실제 관측 평균 · 넓은 화면의 1주 평균에 마우스·초점을 두면 해당 기간으로 전환" : ""}`,
			direction: v.change === null ? "unknown" : v.change > 0 ? "up" : v.change < 0 ? "down" : "flat",
			change: v.change === null ? "등락 미확인" : `${signedReferenceChange(v.change, p.id === "jpykrw100" ? 4 : 2)} ${p.unit} (${signedReferenceChange(v.percent)}%)`,
			comparison: v.comparisonDate ? `${v.comparisonDate} 발표 대비` : null,
			averages,
			averageLines,
			averageHelp: {
				brief: `ECB의 일별 참고율로 계산한 ${p.label}입니다. 실제 은행 매매환율은 아닙니다.`,
				asOf: window.end,
				receivedAt: (r.history ?? r.daily).observedAt,
				sourceUrl: (r.history ?? r.daily).sourceUrl
			}
		};
	}) : [];
	const hasInterestTreasury = [
		...TREASURY_INTEREST_IDS,
		...KOREA_TREASURY_INTEREST_IDS,
		...JAPAN_TREASURY_INTEREST_IDS,
		...FRANCE_TREASURY_INTEREST_IDS,
		...CHINA_TREASURY_INTEREST_IDS
	].some((id) => interest.ids.includes(id));
	const treasuryViews = (tab === "bonds" || onlyInterest) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicTreasuryCountries, {
		interest,
		onlyInterest,
		renderUnitedStates: renderTreasury
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "market-page",
		"aria-label": "시장",
		"data-market-mode": "public",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockSearch, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketOverview, {
				bitcoinView: bitcoinView?.(active),
				vixView,
				cnnView
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "market-page-filters public-market-tabs",
				role: "tablist",
				"aria-label": "시장 보기",
				children: marketTabs.map(([key, label], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					ref: key === "watchlist" ? interestFilter : void 0,
					"aria-label": key === "watchlist" ? "관심 지표 보기" : void 0,
					type: "button",
					id: `${tabId}-${key}`,
					role: "tab",
					"aria-selected": tab === key,
					"aria-controls": tab === key ? `${tabId}-panel-${key}` : void 0,
					tabIndex: tab === key ? 0 : -1,
					onClick: () => select(key),
					onKeyDown: (event) => {
						const next = event.key === "ArrowRight" ? (index + 1) % marketTabs.length : event.key === "ArrowLeft" ? (index + marketTabs.length - 1) % marketTabs.length : event.key === "Home" ? 0 : event.key === "End" ? marketTabs.length - 1 : null;
						if (next === null) return;
						event.preventDefault();
						select(marketTabs[next][0]);
						event.currentTarget.parentElement?.querySelectorAll("[role=\"tab\"]")[next]?.focus();
					},
					children: [label, key === "watchlist" && interests.snapshot.durable ? ` ${interest.ids.length}` : null]
				}, key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "tabpanel",
				id: `${tabId}-panel-${tab}`,
				"aria-labelledby": `${tabId}-${tab}`,
				tabIndex: 0,
				className: "public-market-panel",
				"data-interest-view": onlyInterest ? "true" : void 0,
				children: [
					interests.message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "public-market-watchlist-status",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							children: interests.message
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "public-market-watchlist-recovery",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-describedby": `${tabId}-reload-hint`,
								onClick: (event) => {
									event.currentTarget.closest(".market-page")?.querySelector(".public-market-tabs [aria-selected=\"true\"]")?.focus({ preventScroll: true });
									interests.reload();
								},
								children: "저장된 목록 다시 읽기"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								id: `${tabId}-reload-hint`,
								children: "임시 선택을 저장된 목록으로 교체합니다."
							})]
						})]
					}),
					(tab === "indices" || onlyInterest) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						(!onlyInterest || MARKET_INDEX_ITEMS.some((item) => interest.ids.includes(item.id))) && (indexView ? indexView({
							interest,
							onlyInterest
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnconnectedIndices, {
							interest,
							onlyInterest
						})),
						r && (!onlyInterest || fxIds.some((id) => interest.ids.includes(id))) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "market-indicators reference-rates-table",
							"aria-label": "ECB 참고환율",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
								className: "reference-rates-heading",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "public-reference-heading-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "환율" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketDataHelp, {
										floating: true,
										compact: true,
										label: "환율",
										brief: "모든 환율은 앞 통화 1단위 기준입니다.",
										asOf: r.daily.observations[0].date,
										receivedAt: r.daily.observedAt,
										sourceUrl: r.daily.sourceUrl,
										summary: [
											"ECB 참고율 · 1엔당 원화",
											`기준 ${r.daily.observations[0].date}`,
											"보관자료 · 자동 갱신 없음"
										],
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketMetricNote, {
												meaning: "엔/원은 1엔당 원화, 나머지도 앞 통화 1단위 기준입니다.",
												observedAt: r.daily.observedAt,
												source: r.daily.sourceUrl
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"자료 기준일 ",
												r.daily.observations[0].date,
												" · 원문 수신 ",
												r.daily.observedAt,
												". 수신시각은 자료 기준시각이 아닙니다."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "저장된 일별 참고율이며 자동 갱신 서비스가 아닙니다. 정확한 발표시각·다음 갱신시각은 미제공입니다." })
										]
									})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "reference-rate-groups",
								children: (onlyInterest ? [{
									name: "환율",
									rows
								}] : [{
									name: "원화 기준",
									rows: rows.slice(0, 5)
								}, {
									name: "외화 간 환율",
									rows: rows.slice(5)
								}]).map((g) => ({
									...g,
									rows: g.rows.filter((p) => !onlyInterest || interest.ids.includes(p.id))
								})).filter((g) => g.rows.length).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "reference-rate-group",
									role: "group",
									"aria-label": g.name,
									children: [!onlyInterest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: g.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceRateRows, {
										interest,
										rows: g.rows,
										onOpen: (id, button) => {
											opener.current = button;
											setDetail(id);
										}
									})]
								}, g.name))
							})]
						}) : !r ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							children: "공개 참고환율 자료 확인 필요 · 대체 데이터 없음"
						}) : null,
						onlyInterest && !interest.ids.length && interests.snapshot.durable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "market-empty",
							children: "관심 지표가 없습니다. 하트를 눌러 추가하세요."
						})
					] }),
					tab === "disclosures" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "public-market-disclosures",
						"aria-label": "공시",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicDisclosures, {})
					}),
					onlyInterest ? hasInterestTreasury && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "market-interest-treasuries",
						"aria-label": "관심 채권",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
							className: "public-reference-heading-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "채권" })
						}), treasuryViews]
					}) : treasuryViews,
					tab === "heatmap" && heatmapView,
					(tab === "commodities" || onlyInterest) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicCommodities, {
						interest,
						onlyInterest
					})
				]
			}),
			detail && r && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicReferenceDetail, {
				release: r,
				pairId: detail,
				onClose: () => {
					setDetail(null);
					opener.current?.focus();
				}
			}, detail)
		]
	});
}
var import_jsx_runtime, import_react, baseMarketTabs;
function init_PublicReferenceMarket() {
	return (init_PublicReferenceMarket = __esmMin((() => {
		init_PublicTreasuryCountries();
		init_StockSearchBox();
		init_PublicReferenceDetail();
		init_PublicCommodities();
		import_jsx_runtime = require_jsx_runtime();
		import_react = require_react();
		init_useMarketWatchlist();
		init_MarketDataHelp();
		init_public_reference();
		init_MarketMetricNote();
		init_MarketOverview();
		init_rateWindowAverage();
		init_WebDemoMarketPanels();
		init_PublicTreasuryCurve();
		init_PublicJapanTreasury();
		init_PublicKoreaTreasury();
		init_PublicFranceTreasury();
		init_PublicChinaTreasury();
		init_PublicDisclosures();
		init_ReferenceRatesTable();
		init_contract();
		init_market_page();
		init_market_widgets();
		init_reference_rate_details();
		baseMarketTabs = [
			["indices", "지수 · 환율"],
			["bonds", "채권"],
			["commodities", "원자재"]
		];
	})))();
}
//#endregion
export { PublicReferenceDetail as a, referenceObservationDates as i, init_PublicReferenceMarket as n, init_PublicReferenceDetail as o, referenceGeometry as r, PublicReferenceMarket as t };
