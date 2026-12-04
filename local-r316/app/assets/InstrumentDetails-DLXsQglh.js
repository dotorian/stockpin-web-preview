import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { t as require_react_dom } from "./react-dom-nr6wUBgj.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { t as init_reference_line_chart } from "./reference-line-chart-g90s46Ti.js";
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/history.ts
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/historySession.ts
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/charts/chart-surface.css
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/charts/chartSurface.ts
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/stockChartRenderer.ts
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
	const setMode = (next) => {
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
	let disposed = false;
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/HistoryProvenance.tsx
/** Presentation only: never substitute a render clock for a provider reference or receipt. */
function timestamp(value, zone) {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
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
	if (typeof value === "string") return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
		dateTime: value,
		children: value
	});
	return timestamp((/* @__PURE__ */ new Date(value * 1e3)).toISOString(), zone);
}
function HistoryProvenance({ snapshot: s }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
		className: "instrument-provenance",
		children: [
			s.source,
			" · ",
			s.currency,
			" · ",
			intervals[s.actualInterval],
			" · 시간대 ",
			s.exchangeTimezone,
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
			"자료 기준시각 ",
			s.sourceAsOf === null ? "미제공" : timestamp(s.sourceAsOf, s.exchangeTimezone),
			" · 자료 수신 ",
			timestamp(s.fetchedAt, s.exchangeTimezone),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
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
var import_jsx_runtime$1, intervals, adjustments, sessions, delays, coverages;
function init_HistoryProvenance() {
	return (init_HistoryProvenance = __esmMin((() => {
		import_jsx_runtime$1 = require_jsx_runtime();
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/instrument.css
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
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/InstrumentDetails.tsx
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
	const [owned, setOwned] = (0, import_react.useState)({
		loader: loadHistory,
		state: { status: "unavailable" }
	});
	const state = owned.loader === loadHistory ? owned.state : { status: "loading" };
	const { id, name, ticker, market, currency } = instrument;
	(0, import_react.useEffect)(() => {
		const session = createHistorySession(loadHistory, (state) => setOwned({
			loader: loadHistory,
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
		loadHistory
	]);
	const content = state.status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartCanvas, {
		snapshot: state.snapshot,
		library: chartLibrary,
		mode,
		theme
	}, `${state.snapshot.instrumentId}:${range}`), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryProvenance, { snapshot: state.snapshot })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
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
		library && !failure && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("output", {
			className: "instrument-crosshair",
			children: hover ? `${time} · 시가 ${hover.open} / 고가 ${hover.high} / 저가 ${hover.low} / 종가 ${hover.close} ${snapshot.currency} · 거래량 ${hover.volume ?? "미제공"}` : "차트 위에서 날짜와 가격 확인"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "instrument-attribution",
			href: "https://www.tradingview.com/",
			target: "_blank",
			rel: "noreferrer",
			children: "TradingView Lightweight Charts™"
		})
	] });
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
		init_reference_line_chart();
		init_instrument();
		import_jsx_runtime = require_jsx_runtime();
		serverTheme = () => "light";
		noThemeSubscription = () => () => {};
	})))();
}
//#endregion
export { chartSurfaceOptions as a, init_history as c, RotateCcw as d, init_rotate_ccw as f, chartSeriesColors as i, projectSeries as l, init_InstrumentDetails as n, init_chartSurface as o, init_instrument as r, init_chart_surface as s, InstrumentDetails as t, validateHistory as u };
