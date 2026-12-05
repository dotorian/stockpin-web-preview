import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { t as require_react_dom } from "./react-dom-nr6wUBgj.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { n as init_MarketNamedPanel, t as MarketNamedPanel } from "./MarketNamedPanel-INLXg3Xw.js";
import { i as referenceDrawingNeedsFocusReturn, n as createReferenceAnnotations, t as init_reference_line_chart } from "./reference-line-chart-Dmo-fA7r.js";
//#region ../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var __iconData, RotateCcw;
function init_rotate_ccw() {
	return (init_rotate_ccw = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "rotate-ccw",
			size: 24,
			node: [["path", {
				d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
				key: "1357e3"
			}], ["path", {
				d: "M3 3v5h5",
				key: "1xhq8a"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		RotateCcw = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/history.ts
/** Compare validated nonnegative decimal strings without rounding their bounds.
* Canonicalization is local to comparison; published wire strings stay exact. */
function priceOrder(left, right) {
	const [leftWhole, leftFraction = ""] = left.split("."), [rightWhole, rightFraction = ""] = right.split(".");
	const a = leftWhole.replace(/^0+/, "") || "0", b = rightWhole.replace(/^0+/, "") || "0";
	if (a.length !== b.length) return a.length < b.length ? -1 : 1;
	if (a !== b) return a < b ? -1 : 1;
	for (let i = 0; i < Math.max(leftFraction.length, rightFraction.length); i++) {
		const x = leftFraction[i] ?? "0", y = rightFraction[i] ?? "0";
		if (x !== y) return x < y ? -1 : 1;
	}
	return 0;
}
function validateHistory(input, query) {
	if (!input || typeof input !== "object") return fail();
	const s = input;
	if (s.instrumentId !== query.instrument.id || s.range !== query.range || s.actualInterval !== query.interval || s.currency !== query.instrument.currency) return fail();
	if (typeof s.source !== "string" || !s.source.trim() || !iso(s.fetchedAt) || s.sourceAsOf !== null && !iso(s.sourceAsOf)) return fail();
	try {
		if (typeof s.exchangeTimezone !== "string") return fail();
		new Intl.DateTimeFormat("en", { timeZone: s.exchangeTimezone });
	} catch {
		return fail();
	}
	if (![
		"adjusted",
		"unadjusted",
		"unknown"
	].includes(s.adjustment) || ![
		"regular",
		"extended",
		"mixed",
		"unknown"
	].includes(s.session) || ![
		"realtime",
		"delayed",
		"end-of-day",
		"unknown"
	].includes(s.delayStatus)) return fail();
	const intraday = [
		"5m",
		"15m",
		"1h"
	].includes(s.actualInterval);
	const timeValid = (t) => intraday ? typeof t === "number" && Number.isSafeInteger(t) && t > 0 && t < 1e11 : typeof t === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t) && Number.isFinite(Date.parse(t)) && new Date(t).toISOString().slice(0, 10) === t;
	if (!s.coverage || ![
		"complete",
		"partial",
		"unknown"
	].includes(s.coverage.status) || !Array.isArray(s.candles) || s.candles.length > 2e4) return fail();
	if (s.candles.length) {
		if (!timeValid(s.coverage.from) || !timeValid(s.coverage.to) || s.coverage.from > s.coverage.to) return fail();
	} else if (s.coverage.from !== null && !timeValid(s.coverage.from) || s.coverage.to !== null && !timeValid(s.coverage.to)) return fail();
	let previous;
	for (const c of s.candles) {
		if (!c || !timeValid(c.time) || previous !== void 0 && c.time <= previous) return fail();
		if (![
			c.open,
			c.high,
			c.low,
			c.close
		].every((v) => decimal(v)) || c.volume != null && !decimal(c.volume, true)) return fail();
		if (priceOrder(c.low, c.open) > 0 || priceOrder(c.low, c.close) > 0 || priceOrder(c.high, c.open) < 0 || priceOrder(c.high, c.close) < 0) return fail();
		if (c.time < s.coverage.from || c.time > s.coverage.to) return fail();
		previous = c.time;
	}
	return {
		...s,
		coverage: { ...s.coverage },
		candles: s.candles.map((c) => ({ ...c }))
	};
}
function decimalKey(value) {
	const [whole, fraction = ""] = value.split(".");
	const a = whole.replace(/^0+/, "") || "0", b = fraction.replace(/0+$/, "");
	return b ? `${a}.${b}` : a;
}
function numberDecimalKey(value) {
	const [mantissa, exponent] = String(value).toLowerCase().split("e");
	if (exponent === void 0) return decimalKey(mantissa);
	const [whole, fraction = ""] = mantissa.split("."), digits = whole + fraction, point = whole.length + Number(exponent);
	return decimalKey(point <= 0 ? "0." + "0".repeat(-point) + digits : point >= digits.length ? digits + "0".repeat(point - digits.length) : digits.slice(0, point) + "." + digits.slice(point));
}
function plotPrice(value) {
	if (typeof value !== "string" || !/^\d+(\.\d+)?$/.test(value)) throw new HistoryProjectionError();
	const numeric = Number(value);
	if (!Number.isFinite(numeric) || numeric <= 0 || decimalKey(value) !== numberDecimalKey(numeric)) throw new HistoryProjectionError();
	return numeric;
}
function projectSeries(snapshot, mode) {
	return snapshot.candles.map((c) => {
		const open = plotPrice(c.open), high = plotPrice(c.high), low = plotPrice(c.low), close = plotPrice(c.close);
		return mode === "line" ? {
			time: c.time,
			value: close
		} : {
			time: c.time,
			open,
			high,
			low,
			close
		};
	});
}
var fail, decimal, iso, HistoryProjectionError;
function init_history() {
	return (init_history = __esmMin((() => {
		fail = () => {
			throw new Error("공급 자료 형식 불일치");
		};
		decimal = (v, zero = false) => typeof v === "string" && /^\d+(\.\d+)?$/.test(v) && Number.isFinite(Number(v)) && (zero ? Number(v) >= 0 : Number(v) > 0);
		iso = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(v) && Number.isFinite(Date.parse(v));
		HistoryProjectionError = class extends Error {
			constructor() {
				super("가격 자릿수를 차트 숫자로 보존할 수 없음");
				this.name = "HistoryProjectionError";
			}
		};
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/historySession.ts
function createHistorySession(loader, publish) {
	let generation = 0;
	let controller;
	let disposed = false;
	return {
		async load(query) {
			if (disposed) return;
			const expected = {
				...query,
				instrument: { ...query.instrument }
			};
			controller?.abort();
			const own = ++generation;
			const active = new AbortController();
			controller = active;
			if (!loader) {
				publish({ status: "unavailable" });
				return;
			}
			publish({ status: "loading" });
			try {
				const raw = await loader({
					...expected,
					instrument: { ...expected.instrument },
					signal: active.signal,
					generation: own
				});
				if (disposed || own !== generation || active.signal.aborted) return;
				const snapshot = validateHistory(raw, expected);
				publish({
					status: snapshot.candles.length ? "ready" : "empty",
					snapshot
				});
			} catch {
				if (!disposed && own === generation && !active.signal.aborted) publish({ status: "error" });
			}
		},
		dispose() {
			disposed = true;
			generation++;
			controller?.abort();
		}
	};
}
function init_historySession() {
	return (init_historySession = __esmMin((() => {
		init_history();
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/charts/chart-surface.css
function init_chart_surface() {
	return (init_chart_surface = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/charts/chart-surface.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/charts/chartSurface.ts
/** One visual contract, independent of currency, OHLC and data supply. */
function chartSeriesColors(dark, direction) {
	return {
		up: "#e05a5a",
		down: "#5a7fe0",
		line: direction === "up" ? "#e05a5a" : direction === "down" ? "#5a7fe0" : dark ? "#C1C1C1" : "#01A525"
	};
}
function chartSurfaceOptions(dark) {
	return {
		layout: {
			background: { color: dark ? "#111111" : "#F8F8F9" },
			textColor: dark ? "#C1C1C1" : "#3E3E3F",
			fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, sans-serif",
			fontSize: 12,
			attributionLogo: true
		},
		grid: {
			vertLines: { visible: false },
			horzLines: { visible: false }
		},
		rightPriceScale: {
			visible: true,
			borderVisible: false,
			entireTextOnly: true,
			scaleMargins: {
				top: .08,
				bottom: .08
			}
		},
		timeScale: {
			visible: true,
			borderVisible: false,
			timeVisible: false,
			rightOffset: 0
		},
		handleScale: {
			mouseWheel: true,
			pinch: true,
			axisPressedMouseMove: {
				time: true,
				price: false
			}
		},
		handleScroll: {
			mouseWheel: true,
			pressedMouseMove: true,
			horzTouchDrag: true,
			vertTouchDrag: false
		}
	};
}
function init_chartSurface() {
	return (init_chartSurface = __esmMin((() => {
		init_chart_surface();
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/stockChartRenderer.ts
function chartTimeKey(time) {
	return typeof time === "object" ? `${String(time.year).padStart(4, "0")}-${String(time.month).padStart(2, "0")}-${String(time.day).padStart(2, "0")}` : time;
}
function mountStockChart(container, library, snapshot, mode, onHover, theme = "light") {
	const dark = theme === "dark", colors = chartSeriesColors(theme === "dark");
	const chart = library.createChart(container, {
		width: container.clientWidth,
		height: container.clientHeight > 0 ? container.clientHeight : 320,
		...chartSurfaceOptions(dark),
		timeScale: {
			...chartSurfaceOptions(dark).timeScale,
			timeVisible: [
				"5m",
				"15m",
				"1h"
			].includes(snapshot.actualInterval)
		},
		localization: { timeFormatter: (time) => typeof time === "number" ? new Intl.DateTimeFormat("ko-KR", {
			timeZone: snapshot.exchangeTimezone,
			dateStyle: "short",
			timeStyle: "short"
		}).format(/* @__PURE__ */ new Date(time * 1e3)) : String(chartTimeKey(time)) }
	});
	let series;
	let disposed = false;
	const setMode = (next) => {
		if (disposed) return;
		if (series) chart.removeSeries(series);
		series = chart.addSeries(next === "line" ? library.LineSeries : library.CandlestickSeries, next === "line" ? {
			color: colors.line,
			lineWidth: 2,
			lastValueVisible: false,
			priceLineVisible: false
		} : {
			upColor: colors.up,
			downColor: colors.down,
			borderVisible: false,
			wickUpColor: colors.up,
			wickDownColor: colors.down,
			lastValueVisible: false,
			priceLineVisible: false
		});
		series.setData(projectSeries(snapshot, next));
	};
	const crosshair = (event) => {
		if (disposed) return;
		const t = event.time;
		const key = t == null ? void 0 : chartTimeKey(t);
		onHover(event.point ? snapshot.candles.find((c) => c.time === key) ?? null : null);
	};
	try {
		setMode(mode);
		chart.timeScale().fitContent();
		chart.subscribeCrosshairMove(crosshair);
	} catch (error) {
		chart.remove();
		throw error;
	}
	const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
		const rect = entries[0]?.contentRect;
		if (!disposed && rect && rect.width > 0 && rect.height > 0) chart.applyOptions({
			width: rect.width,
			height: rect.height
		});
	});
	observer?.observe(container);
	return {
		setMode,
		fit() {
			if (disposed) return false;
			chart.timeScale().fitContent();
			return true;
		},
		dispose() {
			if (disposed) return;
			disposed = true;
			observer?.disconnect();
			chart.unsubscribeCrosshairMove(crosshair);
			chart.remove();
		}
	};
}
function init_stockChartRenderer() {
	return (init_stockChartRenderer = __esmMin((() => {
		init_chartSurface();
		init_history();
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/HistoryProvenance.tsx
/** Presentation only: never substitute a render clock for a provider reference or receipt. */
function timestamp(value, zone) {
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("time", {
		dateTime: value,
		children: new Intl.DateTimeFormat("ko-KR", {
			timeZone: zone,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23"
		}).format(new Date(value))
	});
}
function observation(value, zone) {
	if (value === null) return "미제공";
	if (typeof value === "string") return /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("time", {
		dateTime: value,
		children: value
	});
	return timestamp((/* @__PURE__ */ new Date(value * 1e3)).toISOString(), zone);
}
function HistoryProvenance({ snapshot: s, compact = false }) {
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("p", {
		className: "instrument-provenance instrument-provenance-compact",
		children: [
			intervals[s.actualInterval],
			" · ",
			coverages[s.coverage.status],
			s.sourceAsOf === null ? " · 기준시각 미제공" : null,
			s.delayStatus === "unknown" ? " · 실시간 여부 미확인" : s.delayStatus === "end-of-day" ? " · 일마감 자료" : s.delayStatus === "delayed" ? " · 지연 자료" : null
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("p", {
		className: "instrument-provenance",
		children: [
			s.source,
			" · ",
			s.currency,
			" · ",
			intervals[s.actualInterval],
			" · 시간대 ",
			s.exchangeTimezone,
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("br", {}),
			"자료 기준시각 ",
			s.sourceAsOf === null ? "미제공" : timestamp(s.sourceAsOf, s.exchangeTimezone),
			" · 자료 수신 ",
			timestamp(s.fetchedAt, s.exchangeTimezone),
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("br", {}),
			"범위 ",
			coverages[s.coverage.status],
			" · 관측 ",
			s.candles.length,
			"개 · ",
			observation(s.coverage.from, s.exchangeTimezone),
			" – ",
			observation(s.coverage.to, s.exchangeTimezone),
			" · ",
			adjustments[s.adjustment],
			" · ",
			delays[s.delayStatus],
			" · ",
			sessions[s.session]
		]
	});
}
var import_jsx_runtime$2, intervals, adjustments, sessions, delays, coverages;
function init_HistoryProvenance() {
	return (init_HistoryProvenance = __esmMin((() => {
		import_jsx_runtime$2 = require_jsx_runtime();
		intervals = {
			"5m": "5분봉",
			"15m": "15분봉",
			"1h": "1시간봉",
			"1d": "일봉",
			"1wk": "주봉",
			"1mo": "월봉"
		};
		adjustments = {
			adjusted: "수정주가",
			unadjusted: "비수정주가",
			unknown: "조정 미확인"
		};
		sessions = {
			regular: "정규장",
			extended: "시간외",
			mixed: "정규·시간외 혼합",
			unknown: "장 구분 미확인"
		};
		delays = {
			realtime: "실시간 제공 분류",
			delayed: "지연 제공",
			"end-of-day": "일마감 제공 분류",
			unknown: "지연 분류 미확인"
		};
		coverages = {
			complete: "공급 범위 충족",
			partial: "일부 관측",
			unknown: "범위 미확인"
		};
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/market/public-reference/referenceChangeDisplay.ts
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
//#region ../dashboard-assets-public-deploy-v1/source/src/features/market/public-reference/referenceHoverText.ts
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
//#region ../dashboard-assets-public-deploy-v1/source/src/features/market/public-reference/referenceLineEngine.ts
function referenceLineSegments(points, dates, allowZero = false) {
	const valid = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
	const indices = /* @__PURE__ */ new Map();
	let previous = "";
	for (const [index, date] of dates.entries()) {
		if (!valid(date) || date <= previous) throw TypeError("관측 날짜 확인 필요");
		indices.set(date, index);
		previous = date;
	}
	const segments = [];
	let last = -2;
	previous = "";
	for (const point of points) {
		const index = indices.get(point.date);
		if (!valid(point.date) || point.date <= previous || index === void 0 || !Number.isFinite(point.value) || point.value < 0 || !allowZero && point.value === 0) throw TypeError("참고환율 관측 확인 필요");
		if (index !== last + 1) segments.push([]);
		segments.at(-1).push({
			time: point.date,
			value: point.value
		});
		last = index;
		previous = point.date;
	}
	return segments;
}
function referenceKeyboardPoint(points, date, key) {
	if (!points.length || ![
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End"
	].includes(key)) return null;
	const found = points.findIndex((p) => p.date === date), current = found < 0 ? points.length - 1 : found;
	return points[key === "Home" ? 0 : key === "End" ? points.length - 1 : key === "ArrowLeft" ? Math.max(0, current - 1) : Math.min(points.length - 1, current + 1)];
}
/** Engine/style lineage: legacy useChartEngine + chart-colors; index baseline is explicit opt-in.
* The legacy network/events/compare/trade hooks and OHLC/volume contract are not reused.
*/
function createReferenceLineChart(container, points, dates, options, load = () => import("./lightweight-charts.standalone.production-Bm00GgTW.js")) {
	const segments = referenceLineSegments(points, dates, options.allowZero);
	const comparisons = (options.comparisons ?? []).map((item) => ({
		...item,
		segments: referenceLineSegments(item.points, dates, options.allowZero)
	}));
	let disposed = false, chart = null;
	if (options.baselinePrice !== void 0 && (!Number.isFinite(options.baselinePrice) || options.baselinePrice < 0 || !options.allowZero && options.baselinePrice === 0)) throw new TypeError("기준값 확인 필요");
	if (options.calendarDates) referenceLineSegments(points, options.calendarDates, options.allowZero);
	let hoverHandler = null;
	let annotations = null, clickHandler = null;
	const destroy = () => {
		if (disposed) return;
		disposed = true;
		annotations?.dispose();
		annotations = null;
		if (chart && clickHandler) chart.unsubscribeClick(clickHandler);
		clickHandler = null;
		if (chart && hoverHandler) chart.unsubscribeCrosshairMove(hoverHandler);
		hoverHandler = null;
		chart?.remove();
		chart = null;
	};
	const ready = load().then((engine) => {
		if (disposed) return false;
		try {
			chart = engine.createChart(container, {
				autoSize: true,
				...chartSurfaceOptions(options.dark),
				crosshair: { mode: engine.CrosshairMode.Magnet },
				localization: { locale: "ko-KR" }
			});
			segments.forEach((data, index) => {
				const shared = {
					lineWidth: 2,
					lineVisible: data.length > 1,
					priceLineVisible: false,
					lastValueVisible: index === segments.length - 1,
					pointMarkersVisible: data.length === 1,
					priceFormat: {
						type: "custom",
						minMove: 1e-8,
						formatter: (value) => {
							if (value > 0 && value < 10 ** -options.digits) return `<${(10 ** -options.digits).toFixed(options.digits)}`;
							return new Intl.NumberFormat("ko-KR", {
								minimumFractionDigits: options.digits,
								maximumFractionDigits: options.digits
							}).format(value);
						}
					}
				};
				const series = options.baselinePrice === void 0 ? chart.addSeries(engine.LineSeries, {
					...shared,
					color: chartSeriesColors(options.dark, options.direction).line
				}) : chart.addSeries(engine.BaselineSeries, {
					...shared,
					baseValue: {
						type: "price",
						price: options.baselinePrice
					},
					topLineColor: chartSeriesColors(options.dark).up,
					bottomLineColor: chartSeriesColors(options.dark).down,
					topFillColor1: "transparent",
					topFillColor2: "transparent",
					bottomFillColor1: "transparent",
					bottomFillColor2: "transparent"
				});
				const known = new Map(data.map((p) => [p.time, p]));
				series.setData(index === 0 && options.calendarDates ? options.calendarDates.map((time) => known.get(time) ?? { time }) : data);
				if (index === 0 && options.baselinePrice !== void 0) series.createPriceLine({
					price: options.baselinePrice,
					color: "#a7a7a7",
					lineWidth: 1,
					lineStyle: engine.LineStyle.Dashed,
					axisLabelVisible: false,
					title: "기간 최초 유효 관측값"
				});
				if (index === 0 && options.drawingEnabled) {
					annotations = createReferenceAnnotations({
						priceAt: (y) => series.coordinateToPrice(y),
						create: (price) => series.createPriceLine({
							price,
							color: "#a7a7a7",
							lineWidth: 1,
							lineStyle: engine.LineStyle.Dashed,
							axisLabelVisible: true,
							title: "내 기준선"
						}),
						remove: (line) => series.removePriceLine(line)
					}, options.onAnnotationsChange ?? (() => {}));
					clickHandler = (event) => {
						if (event.time !== void 0 && event.point && event.point.x >= 0 && event.point.x < container.clientWidth && event.point.y >= 0 && event.point.y < container.clientHeight) annotations?.addAt(event.point.y);
					};
					chart.subscribeClick(clickHandler);
				}
			});
			if (options.bridgeMissing) for (let index = 1; index < segments.length; index++) {
				const style = {
					title: "미제공 구간 · 가격 생성 없음",
					lineWidth: 1,
					lineStyle: engine.LineStyle.Dashed,
					lastValueVisible: false,
					priceLineVisible: false,
					crosshairMarkerVisible: false
				};
				(options.baselinePrice === void 0 ? chart.addSeries(engine.LineSeries, {
					...style,
					color: "#a7a7a777"
				}) : chart.addSeries(engine.BaselineSeries, {
					...style,
					baseValue: {
						type: "price",
						price: options.baselinePrice
					},
					topLineColor: "#e05a5a77",
					bottomLineColor: "#5a7fe077",
					topFillColor1: "transparent",
					topFillColor2: "transparent",
					bottomFillColor1: "transparent",
					bottomFillColor2: "transparent"
				})).setData([segments[index - 1].at(-1), segments[index][0]]);
			}
			comparisons.forEach((item) => item.segments.forEach((data) => {
				chart.addSeries(engine.LineSeries, {
					title: item.label,
					color: "#a7a7a77a",
					lineStyle: engine.LineStyle.Dashed,
					lineWidth: 1,
					priceLineVisible: false,
					lastValueVisible: false,
					crosshairMarkerVisible: false
				}).setData(data);
			}));
			if (options.onHover) {
				hoverHandler = (event) => {
					const t = event.time;
					const date = typeof t === "object" ? `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}` : typeof t === "string" ? t : null;
					options.onHover(event.point && date ? points.find((p) => p.date === date) ?? null : null);
				};
				chart.subscribeCrosshairMove(hoverHandler);
			}
			chart.timeScale().fitContent();
			return true;
		} catch (error) {
			annotations?.dispose();
			annotations = null;
			if (chart && clickHandler) chart.unsubscribeClick(clickHandler);
			clickHandler = null;
			chart?.remove();
			chart = null;
			throw error;
		}
	});
	/** Geometry of the actual price pane only. This does not create a source observation. */
	const addDrawingAtRatio = (ratio) => {
		if (disposed || !annotations || !chart || !Number.isFinite(ratio) || ratio < 0 || ratio > 1) return false;
		try {
			const height = chart.panes()[0]?.getHeight();
			if (height === void 0 || !Number.isFinite(height) || height <= 0) return false;
			return annotations.addAt((height - 1) * ratio);
		} catch {
			return false;
		}
	};
	return {
		ready,
		destroy,
		fit: () => chart?.timeScale().fitContent(),
		setDrawing: (value) => annotations?.setArmed(value) ?? false,
		addDrawingAtRatio,
		undoDrawing: () => annotations?.undo() ?? false,
		clearDrawings: () => annotations?.clear() ?? false
	};
}
function init_referenceLineEngine() {
	return (init_referenceLineEngine = __esmMin((() => {
		init_chartSurface();
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/vendor/lightweight-charts-5.1.0/licenseTexts.ts
var tradingViewNotice, tradingViewLicense, fancyCanvasLicense;
function init_licenseTexts() {
	return (init_licenseTexts = __esmMin((() => {
		tradingViewNotice = "TradingView Lightweight Charts™\nCopyright (с) 2025 TradingView, Inc. https://www.tradingview.com/\n";
		tradingViewLicense = "                                 Apache License\n                           Version 2.0, January 2004\n                        http://www.apache.org/licenses/\n\n   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n\n   1. Definitions.\n\n      \"License\" shall mean the terms and conditions for use, reproduction,\n      and distribution as defined by Sections 1 through 9 of this document.\n\n      \"Licensor\" shall mean the copyright owner or entity authorized by\n      the copyright owner that is granting the License.\n\n      \"Legal Entity\" shall mean the union of the acting entity and all\n      other entities that control, are controlled by, or are under common\n      control with that entity. For the purposes of this definition,\n      \"control\" means (i) the power, direct or indirect, to cause the\n      direction or management of such entity, whether by contract or\n      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n      outstanding shares, or (iii) beneficial ownership of such entity.\n\n      \"You\" (or \"Your\") shall mean an individual or Legal Entity\n      exercising permissions granted by this License.\n\n      \"Source\" form shall mean the preferred form for making modifications,\n      including but not limited to software source code, documentation\n      source, and configuration files.\n\n      \"Object\" form shall mean any form resulting from mechanical\n      transformation or translation of a Source form, including but\n      not limited to compiled object code, generated documentation,\n      and conversions to other media types.\n\n      \"Work\" shall mean the work of authorship, whether in Source or\n      Object form, made available under the License, as indicated by a\n      copyright notice that is included in or attached to the work\n      (an example is provided in the Appendix below).\n\n      \"Derivative Works\" shall mean any work, whether in Source or Object\n      form, that is based on (or derived from) the Work and for which the\n      editorial revisions, annotations, elaborations, or other modifications\n      represent, as a whole, an original work of authorship. For the purposes\n      of this License, Derivative Works shall not include works that remain\n      separable from, or merely link (or bind by name) to the interfaces of,\n      the Work and Derivative Works thereof.\n\n      \"Contribution\" shall mean any work of authorship, including\n      the original version of the Work and any modifications or additions\n      to that Work or Derivative Works thereof, that is intentionally\n      submitted to Licensor for inclusion in the Work by the copyright owner\n      or by an individual or Legal Entity authorized to submit on behalf of\n      the copyright owner. For the purposes of this definition, \"submitted\"\n      means any form of electronic, verbal, or written communication sent\n      to the Licensor or its representatives, including but not limited to\n      communication on electronic mailing lists, source code control systems,\n      and issue tracking systems that are managed by, or on behalf of, the\n      Licensor for the purpose of discussing and improving the Work, but\n      excluding communication that is conspicuously marked or otherwise\n      designated in writing by the copyright owner as \"Not a Contribution.\"\n\n      \"Contributor\" shall mean Licensor and any individual or Legal Entity\n      on behalf of whom a Contribution has been received by Licensor and\n      subsequently incorporated within the Work.\n\n   2. Grant of Copyright License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      copyright license to reproduce, prepare Derivative Works of,\n      publicly display, publicly perform, sublicense, and distribute the\n      Work and such Derivative Works in Source or Object form.\n\n   3. Grant of Patent License. Subject to the terms and conditions of\n      this License, each Contributor hereby grants to You a perpetual,\n      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n      (except as stated in this section) patent license to make, have made,\n      use, offer to sell, sell, import, and otherwise transfer the Work,\n      where such license applies only to those patent claims licensable\n      by such Contributor that are necessarily infringed by their\n      Contribution(s) alone or by combination of their Contribution(s)\n      with the Work to which such Contribution(s) was submitted. If You\n      institute patent litigation against any entity (including a\n      cross-claim or counterclaim in a lawsuit) alleging that the Work\n      or a Contribution incorporated within the Work constitutes direct\n      or contributory patent infringement, then any patent licenses\n      granted to You under this License for that Work shall terminate\n      as of the date such litigation is filed.\n\n   4. Redistribution. You may reproduce and distribute copies of the\n      Work or Derivative Works thereof in any medium, with or without\n      modifications, and in Source or Object form, provided that You\n      meet the following conditions:\n\n      (a) You must give any other recipients of the Work or\n          Derivative Works a copy of this License; and\n\n      (b) You must cause any modified files to carry prominent notices\n          stating that You changed the files; and\n\n      (c) You must retain, in the Source form of any Derivative Works\n          that You distribute, all copyright, patent, trademark, and\n          attribution notices from the Source form of the Work,\n          excluding those notices that do not pertain to any part of\n          the Derivative Works; and\n\n      (d) If the Work includes a \"NOTICE\" text file as part of its\n          distribution, then any Derivative Works that You distribute must\n          include a readable copy of the attribution notices contained\n          within such NOTICE file, excluding those notices that do not\n          pertain to any part of the Derivative Works, in at least one\n          of the following places: within a NOTICE text file distributed\n          as part of the Derivative Works; within the Source form or\n          documentation, if provided along with the Derivative Works; or,\n          within a display generated by the Derivative Works, if and\n          wherever such third-party notices normally appear. The contents\n          of the NOTICE file are for informational purposes only and\n          do not modify the License. You may add Your own attribution\n          notices within Derivative Works that You distribute, alongside\n          or as an addendum to the NOTICE text from the Work, provided\n          that such additional attribution notices cannot be construed\n          as modifying the License.\n\n      You may add Your own copyright statement to Your modifications and\n      may provide additional or different license terms and conditions\n      for use, reproduction, or distribution of Your modifications, or\n      for any such Derivative Works as a whole, provided Your use,\n      reproduction, and distribution of the Work otherwise complies with\n      the conditions stated in this License.\n\n   5. Submission of Contributions. Unless You explicitly state otherwise,\n      any Contribution intentionally submitted for inclusion in the Work\n      by You to the Licensor shall be under the terms and conditions of\n      this License, without any additional terms or conditions.\n      Notwithstanding the above, nothing herein shall supersede or modify\n      the terms of any separate license agreement you may have executed\n      with Licensor regarding such Contributions.\n\n   6. Trademarks. This License does not grant permission to use the trade\n      names, trademarks, service marks, or product names of the Licensor,\n      except as required for reasonable and customary use in describing the\n      origin of the Work and reproducing the content of the NOTICE file.\n\n   7. Disclaimer of Warranty. Unless required by applicable law or\n      agreed to in writing, Licensor provides the Work (and each\n      Contributor provides its Contributions) on an \"AS IS\" BASIS,\n      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n      implied, including, without limitation, any warranties or conditions\n      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n      PARTICULAR PURPOSE. You are solely responsible for determining the\n      appropriateness of using or redistributing the Work and assume any\n      risks associated with Your exercise of permissions under this License.\n\n   8. Limitation of Liability. In no event and under no legal theory,\n      whether in tort (including negligence), contract, or otherwise,\n      unless required by applicable law (such as deliberate and grossly\n      negligent acts) or agreed to in writing, shall any Contributor be\n      liable to You for damages, including any direct, indirect, special,\n      incidental, or consequential damages of any character arising as a\n      result of this License or out of the use or inability to use the\n      Work (including but not limited to damages for loss of goodwill,\n      work stoppage, computer failure or malfunction, or any and all\n      other commercial damages or losses), even if such Contributor\n      has been advised of the possibility of such damages.\n\n   9. Accepting Warranty or Additional Liability. While redistributing\n      the Work or Derivative Works thereof, You may choose to offer,\n      and charge a fee for, acceptance of support, warranty, indemnity,\n      or other liability obligations and/or rights consistent with this\n      License. However, in accepting such obligations, You may act only\n      on Your own behalf and on Your sole responsibility, not on behalf\n      of any other Contributor, and only if You agree to indemnify,\n      defend, and hold each Contributor harmless for any liability\n      incurred by, or claims asserted against, such Contributor by reason\n      of your accepting any such warranty or additional liability.\n\n   END OF TERMS AND CONDITIONS\n\n   APPENDIX: How to apply the Apache License to your work.\n\n      To apply the Apache License to your work, attach the following\n      boilerplate notice, with the fields enclosed by brackets \"[]\"\n      replaced with your own identifying information. (Don't include\n      the brackets!)  The text should be enclosed in the appropriate\n      comment syntax for the file format. We also recommend that a\n      file or class name and description of purpose be included on the\n      same \"printed page\" as the copyright notice for easier\n      identification within third-party archives.\n\n   Copyright 2023 TradingView, Inc.\n\n   Licensed under the Apache License, Version 2.0 (the \"License\");\n   you may not use this file except in compliance with the License.\n   You may obtain a copy of the License at\n\n       http://www.apache.org/licenses/LICENSE-2.0\n\n   Unless required by applicable law or agreed to in writing, software\n   distributed under the License is distributed on an \"AS IS\" BASIS,\n   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n   See the License for the specific language governing permissions and\n   limitations under the License.\n";
		fancyCanvasLicense = "Copyright (c) 2019 TradingView, Inc\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n";
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/market/public-reference/PublicReferenceLineChart.tsx
function ChartSoftwareNotices() {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(MarketNamedPanel, {
		className: "reference-chart-licenses",
		title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "차트 소프트웨어 고지" }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
				href: "https://www.tradingview.com/",
				target: "_blank",
				rel: "noreferrer",
				children: "TradingView Lightweight Charts™ 5.1.0"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("pre", {
				tabIndex: 0,
				children: tradingViewNotice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
				title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "Apache License 2.0" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("pre", {
					tabIndex: 0,
					children: tradingViewLicense
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
				title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "fancy-canvas · MIT License" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("pre", {
					tabIndex: 0,
					children: fancyCanvasLicense
				})
			})
		]
	});
}
/** Actual legacy canvas engine. Values and observed dates come only from the decoded release. */
function PublicReferenceLineChart({ points, dates, label, digits, kind = "fx", unit, allowDrawing = false, direction, comparisons, baselinePrice, bridgeMissing = false, calendarDates, keyboardNavigation = true, hoverFormatter }) {
	const [hover, setHover] = (0, import_react$1.useState)(null);
	const keyboardDescription = (0, import_react$1.useId)();
	const root = (0, import_react$1.useRef)(null), handle = (0, import_react$1.useRef)(null);
	const [dark, setDark] = (0, import_react$1.useState)(true), [status, setStatus] = (0, import_react$1.useState)("loading");
	const [annotation, setAnnotation] = (0, import_react$1.useState)({
		armed: false,
		count: 0,
		error: null
	});
	const drawingTrigger = (0, import_react$1.useRef)(null), drawingPosition = (0, import_react$1.useRef)(null), drawingAdd = (0, import_react$1.useRef)(null), drawingUndo = (0, import_react$1.useRef)(null), drawingClear = (0, import_react$1.useRef)(null), drawingFallback = (0, import_react$1.useRef)(null);
	const pendingDrawingFocus = (0, import_react$1.useRef)(false);
	const focusDrawingControl = (count, error = false) => {
		const target = error ? drawingFallback.current : count >= 20 ? drawingUndo.current : drawingTrigger.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	};
	const [drawingHeight, setDrawingHeight] = (0, import_react$1.useState)(50), [drawingNotice, setDrawingNotice] = (0, import_react$1.useState)(null);
	(0, import_react$1.useEffect)(() => {
		if (annotation.armed) drawingPosition.current?.focus({ preventScroll: true });
	}, [annotation.armed]);
	(0, import_react$1.useEffect)(() => {
		if (!pendingDrawingFocus.current) return;
		pendingDrawingFocus.current = false;
		focusDrawingControl(annotation.count, !!annotation.error);
	}, [annotation]);
	(0, import_react$1.useEffect)(() => {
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
	(0, import_react$1.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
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
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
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
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
				type: "button",
				ref: drawingFallback,
				className: "reference-line-reset",
				disabled: status !== "ready",
				"aria-label": "차트 범위 초기화",
				"aria-description": status === "ready" ? "차트 범위 초기화" : status === "loading" ? "차트 준비 중" : "차트 표시를 사용할 수 없어 초기화할 수 없습니다",
				onClick: () => {
					if (status === "ready") handle.current?.fit();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(RotateCcw, {
					size: 14,
					"aria-hidden": "true"
				})
			}),
			allowDrawing && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
				className: "reference-chart-drawing",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
						role: "group",
						"aria-label": "임시 수평 기준선",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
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
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
								type: "button",
								ref: drawingUndo,
								disabled: status !== "ready" || !!annotation.error || annotation.count === 0,
								onClick: () => handle.current?.undoDrawing(),
								children: "마지막 선 취소"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
								type: "button",
								ref: drawingClear,
								disabled: status !== "ready" || !!annotation.error || annotation.count === 0,
								onClick: () => handle.current?.clearDrawings(),
								children: "선 모두 지우기"
							})
						]
					}),
					annotation.armed && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
						className: "reference-chart-keyboard-drawing",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("label", { children: [
							"기준선 높이",
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("input", {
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
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: [
								"아래에서 ",
								drawingHeight,
								"% · 시세 값 아님"
							] })
						] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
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
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
						role: annotation.error ? "alert" : "status",
						children: annotation.error ?? drawingNotice ?? (annotation.armed ? "차트를 누르거나 높이를 화살표로 조절한 뒤 선 추가 버튼을 누르세요. Escape로 취소합니다." : `내 기준선 ${annotation.count}/20개 · 수평선 버튼을 누른 뒤 차트에서 높이를 선택합니다.`)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "내 기준선은 관측값이 아니며 저장되지 않습니다. 상세 닫기·기간·테마·자료 변경 시 사라집니다." })
				]
			}),
			status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				className: "reference-line-status",
				role: "status",
				children: "차트 준비 중"
			}),
			status === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				className: "reference-line-status",
				role: "alert",
				children: "차트를 표시하지 못했습니다. 날짜별 값은 아래에서 확인할 수 있습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("output", {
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
var import_react$1, import_jsx_runtime$1;
function init_PublicReferenceLineChart() {
	return (init_PublicReferenceLineChart = __esmMin((() => {
		init_referenceHoverText();
		init_MarketNamedPanel();
		import_react$1 = require_react();
		init_rotate_ccw();
		init_referenceLineEngine();
		init_licenseTexts();
		init_reference_line_chart();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/instrument.css
function init_instrument() {
	return (init_instrument = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/instrument/instrument.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../dashboard-assets-public-deploy-v1/source/src/features/instrument/InstrumentDetails.tsx
function documentTheme() {
	return typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
function subscribeDocumentTheme(notify) {
	if (typeof document === "undefined" || typeof MutationObserver === "undefined") return () => {};
	const observer = new MutationObserver(notify);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"]
	});
	return () => observer.disconnect();
}
function instrumentKey({ id, name, ticker, market, currency }) {
	return JSON.stringify([
		id,
		name,
		ticker,
		market,
		currency
	]);
}
function InstrumentDetails(props) {
	const inheritedTheme = (0, import_react.useSyncExternalStore)(props.theme === void 0 ? subscribeDocumentTheme : noThemeSubscription, documentTheme, serverTheme);
	const theme = props.theme ?? inheritedTheme;
	const identity = instrumentKey(props.instrument);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "instrument-details sp-chart-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: props.instrument.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				props.instrument.ticker,
				" · ",
				props.instrument.market,
				" · ",
				props.instrument.currency
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockChart, {
				...props,
				theme
			}, identity),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CompanyFacts, { facts: props.facts }, identity),
			props.holding != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "instrument-holding",
				"aria-label": "내 보유",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "내 보유" }), props.holding]
			})
		]
	});
}
function CompanyFacts({ facts }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const extraId = (0, import_react.useId)();
	const rows = (items) => items.map((fact, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: fact.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [fact.value, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
		fact.source,
		" · ",
		fact.asOf ?? "기준시각 미제공"
	] })] })] }, i));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "회사정보",
		className: "instrument-facts",
		children: facts?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: rows(facts.slice(0, 4)) }), facts.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "instrument-facts-toggle",
			type: "button",
			"aria-expanded": expanded,
			"aria-controls": extraId,
			onClick: () => setExpanded(!expanded),
			children: expanded ? "회사정보 접기" : "회사정보 더 보기"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: extraId,
			hidden: !expanded,
			children: expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: rows(facts.slice(4)) })
		})] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "회사정보 미공급" })
	});
}
function StockChart(props) {
	const [range, setRange] = (0, import_react.useState)("3mo");
	const [mode, setMode] = (0, import_react.useState)("line");
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const dialog = (0, import_react.useRef)(null);
	const opener = (0, import_react.useRef)(null);
	const closeButton = (0, import_react.useRef)(null);
	const close = () => {
		const element = dialog.current;
		if (!element?.open) return;
		element.close();
		setExpanded(false);
		if (opener.current?.isConnected && !opener.current.disabled) opener.current.focus({ preventScroll: true });
	};
	(0, import_react.useLayoutEffect)(() => {
		const element = dialog.current;
		if (expanded && element && !element.open) {
			element.showModal();
			closeButton.current?.focus();
		}
		return () => {
			if (element?.open) element.close();
		};
	}, [expanded]);
	const supported = props.supportedRanges ?? [];
	const available = Boolean(props.loadHistory && supported.includes(range));
	const [target, setTarget] = (0, import_react.useState)(null);
	const toolbar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "instrument-toolbar",
		role: "group",
		"aria-label": "차트 기간과 형태",
		children: [["3mo", "1y"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: !props.loadHistory || !supported.includes(value),
			"aria-pressed": range === value,
			onClick: () => setRange(value),
			children: value === "3mo" ? "3개월" : "1년"
		}, value)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			disabled: !available || !props.chartLibrary,
			"aria-pressed": mode === "candle",
			onClick: () => setMode(mode === "line" ? "candle" : "line"),
			children: mode === "line" ? "캔들" : "라인"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "instrument-chart",
		"aria-label": "가격 차트",
		children: [
			expanded && target ? (0, import_react_dom.createPortal)(toolbar, target) : toolbar,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				ref: opener,
				className: "instrument-expand",
				type: "button",
				disabled: !available || !props.chartLibrary,
				"aria-label": "차트 확대",
				"aria-haspopup": "dialog",
				onClick: () => {
					setTarget(dialog.current);
					setExpanded(true);
				},
				children: "↗"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryChart, {
				...props,
				range,
				mode,
				target: expanded ? target : null,
				loadHistory: available ? props.loadHistory : void 0
			}, `${range}:${available}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
				ref: dialog,
				onKeyDown: (event) => {
					if (event.key !== "Tab" || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
					const items = Array.from(event.currentTarget.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])")).filter((node) => !node.hidden && node.checkVisibility?.() !== false);
					const first = items[0], last = items.at(-1), current = event.currentTarget.ownerDocument.activeElement;
					if (first && (event.shiftKey && current === first || !event.shiftKey && current === last)) {
						event.preventDefault();
						(event.shiftKey ? last : first)?.focus({ preventScroll: true });
					}
				},
				className: "instrument-expanded",
				"data-theme": props.theme,
				"aria-label": `${props.instrument.name} · ${props.instrument.ticker} 확대 차트`,
				onCancel: (event) => {
					event.preventDefault();
					close();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					props.instrument.name,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						props.instrument.ticker,
						" · ",
						props.instrument.currency
					] })
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: closeButton,
					type: "button",
					"aria-label": "확대 차트 닫기",
					onClick: close,
					children: "×"
				})] })
			})
		]
	});
}
function HistoryChart({ instrument, range, loadHistory, chartLibrary, mode, theme, target }) {
	const requestKey = JSON.stringify([
		instrument.id,
		instrument.name,
		instrument.ticker,
		instrument.market,
		instrument.currency,
		range
	]);
	const [owned, setOwned] = (0, import_react.useState)({
		loader: loadHistory,
		requestKey,
		state: { status: "unavailable" }
	});
	const state = owned.loader === loadHistory && owned.requestKey === requestKey ? owned.state : { status: "loading" };
	const { id, name, ticker, market, currency } = instrument;
	(0, import_react.useEffect)(() => {
		const session = createHistorySession(loadHistory, (state) => setOwned({
			loader: loadHistory,
			requestKey,
			state
		}));
		session.load({
			instrument: {
				id,
				name,
				ticker,
				market,
				currency
			},
			range,
			interval: "1d"
		});
		return () => session.dispose();
	}, [
		id,
		name,
		ticker,
		market,
		currency,
		range,
		loadHistory,
		requestKey
	]);
	const content = state.status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCanvas, {
			snapshot: state.snapshot,
			library: chartLibrary,
			mode,
			theme
		}, `${state.snapshot.instrumentId}:${range}`),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryProvenance, {
			snapshot: state.snapshot,
			compact: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockChartInfo, { snapshot: state.snapshot })
	] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "instrument-chart-empty",
		"data-chart-state": state.status,
		role: "status",
		children: state.status === "loading" ? "차트 불러오는 중" : state.status === "error" ? "차트 자료를 확인할 수 없음" : state.status === "empty" ? "해당 기간 자료 없음" : "차트 자료 미공급"
	});
	return target ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "instrument-expanded-content",
		children: content
	}), target) : content;
}
function ChartCanvas({ snapshot, library, mode, theme }) {
	const container = (0, import_react.useRef)(null);
	const handle = (0, import_react.useRef)(null);
	const [hover, setHover] = (0, import_react.useState)(null);
	const [failure, setFailure] = (0, import_react.useState)(null);
	const [mounted, setMounted] = (0, import_react.useState)(null);
	const ready = !!library && mounted?.library === library && mounted?.snapshot === snapshot && mounted?.theme === theme && !failure;
	(0, import_react.useEffect)(() => {
		setHover(null);
		setFailure(null);
		setMounted(null);
		if (!library || !container.current) return;
		try {
			handle.current = mountStockChart(container.current, library, snapshot, "line", setHover, theme);
			setMounted({
				library,
				snapshot,
				theme
			});
		} catch (error) {
			setFailure(error instanceof HistoryProjectionError ? "precision" : "render");
		}
		return () => {
			handle.current?.dispose();
			handle.current = null;
		};
	}, [
		library,
		snapshot,
		theme
	]);
	(0, import_react.useEffect)(() => {
		try {
			handle.current?.setMode(mode);
		} catch (error) {
			setFailure(error instanceof HistoryProjectionError ? "precision" : "render");
		}
	}, [
		mode,
		library,
		snapshot,
		theme
	]);
	const time = hover ? typeof hover.time === "number" ? new Intl.DateTimeFormat("ko-KR", {
		timeZone: snapshot.exchangeTimezone,
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(hover.time * 1e3)) : hover.time : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: container,
			className: "instrument-chart-canvas",
			role: "img",
			"aria-label": `${snapshot.actualInterval} 가격 차트 · ${snapshot.currency}`
		}),
		library && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "instrument-range-reset",
			type: "button",
			disabled: !ready,
			"aria-label": "차트 범위 초기화",
			"aria-description": ready ? "차트 범위 초기화" : failure ? "차트 표시를 사용할 수 없어 초기화할 수 없습니다" : "차트 준비 중",
			onClick: () => {
				if (!ready) return;
				try {
					handle.current?.fit();
				} catch {
					setFailure("render");
				}
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
				size: 14,
				"aria-hidden": "true"
			})
		}),
		!library ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "status",
			children: "차트 렌더러 미연결"
		}) : failure && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "status",
			children: failure === "precision" ? "가격 자릿수를 보존할 수 없어 차트를 표시하지 않았어요." : "차트 표시를 완료하지 못했어요."
		}),
		library && !failure && hover && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("output", {
			className: "instrument-crosshair",
			children: `${time} · 시가 ${hover.open} / 고가 ${hover.high} / 저가 ${hover.low} / 종가 ${hover.close} ${snapshot.currency} · 거래량 ${hover.volume ?? "미제공"}`
		})
	] });
}
function StockChartInfo({ snapshot }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketNamedPanel, {
		title: "차트 정보",
		className: "instrument-chart-info",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryProvenance, { snapshot }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartSoftwareNotices, {})]
	});
}
var import_react, import_react_dom, import_jsx_runtime, serverTheme, noThemeSubscription;
function init_InstrumentDetails() {
	return (init_InstrumentDetails = __esmMin((() => {
		import_react = require_react();
		import_react_dom = require_react_dom();
		init_rotate_ccw();
		init_history();
		init_historySession();
		init_stockChartRenderer();
		init_HistoryProvenance();
		init_MarketNamedPanel();
		init_PublicReferenceLineChart();
		init_reference_line_chart();
		init_instrument();
		import_jsx_runtime = require_jsx_runtime();
		serverTheme = () => "light";
		noThemeSubscription = () => () => {};
	})))();
}
//#endregion
export { PublicReferenceLineChart as a, referenceCurrentValue as c, init_history as d, projectSeries as f, init_rotate_ccw as h, ChartSoftwareNotices as i, signedReferenceChange as l, RotateCcw as m, init_InstrumentDetails as n, init_PublicReferenceLineChart as o, validateHistory as p, init_instrument as r, init_referenceChangeDisplay as s, InstrumentDetails as t, init_chart_surface as u };
