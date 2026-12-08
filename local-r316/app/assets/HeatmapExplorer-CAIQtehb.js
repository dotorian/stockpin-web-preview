import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-dIOOiOwr.js";
import { n as init_Tooltip, t as Tooltip } from "./Tooltip-Czus30h0.js";
import { n as init_MarketNamedPanel, t as MarketNamedPanel } from "./MarketNamedPanel-D1C9U61d.js";
import { a as init_portfolio, r as compareDecimalStrings } from "./portfolio-BYUOqCBU.js";
import { i as parseMarketSnapshot, n as marketBreadth, r as marketRectangles, t as init_marketSnapshot } from "./marketSnapshot-BtDYhC-I.js";
import { n as init_SingleChoice, t as SingleChoice } from "./SingleChoice-p9bsFEkJ.js";
import { a as MarketDataHelp, o as init_MarketDataHelp, r as init_IconButton, t as CloseButton } from "./IconButton-Bdom4ehG.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/HeatmapSectorPicker.tsx
/** Selection only: no storage writes, inferred sectors or automatic zoom. */
function HeatmapSectorPicker({ sectors, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$5.jsxs)("div", {
		className: "market-sector-picker",
		children: [/* @__PURE__ */ (0, import_jsx_runtime$5.jsx)("span", { children: "업종" }), /* @__PURE__ */ (0, import_jsx_runtime$5.jsx)(SingleChoice, {
			label: "히트맵 업종 확대",
			value: value ?? "",
			placeholder: value ? `${value} · 현재 목록에 없음` : "전체 업종",
			options: [{
				value: "",
				label: "전체 업종"
			}, ...sectors.map((sector) => ({
				value: sector,
				label: sector
			}))],
			onChange: (next) => onChange(next === "" ? null : next)
		})]
	});
}
var import_jsx_runtime$5;
function init_HeatmapSectorPicker() {
	return (init_HeatmapSectorPicker = __esmMin((() => {
		init_SingleChoice();
		import_jsx_runtime$5 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmapProjectionModel.ts
/** Project an already-admitted snapshot; period availability belongs to the caller.
* Keep the supplied row identities and raw strings, including unknown area values.
*/
function buildHeatmapProjection(snapshot, period, sector, selectedSymbol) {
	const rows = sector === null ? snapshot.rows : snapshot.rows.filter((row) => row.sector === sector);
	let excludedAreaCount = 0;
	let visibleSelectedSymbol = null;
	for (const row of rows) {
		if (row.marketCap === null) excludedAreaCount++;
		if (row.symbol === selectedSymbol) visibleSelectedSymbol = row.symbol;
	}
	return {
		market: snapshot.market,
		period,
		sector,
		asOf: snapshot.asOf,
		sourceLabel: snapshot.sourceLabel,
		sourceUrl: snapshot.sourceUrl,
		universeSize: snapshot.universeSize,
		rows,
		selectedSymbol: visibleSelectedSymbol,
		excludedAreaCount
	};
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmapReadableValues.ts
/** Display-only, exact BigInt half-up to 2 decimals. Never converts currency or sorts values. */
function heatmapCapitalization(value, market) {
	const currency = market === "kospi" || market === "kosdaq" ? "KRW" : "USD";
	if (typeof value !== "string" || !/^(0|[1-9]\d{0,29})$/.test(value)) return {
		compact: "미확인",
		exact: null,
		raw: null,
		currency
	};
	const n = BigInt(value), units = currency === "KRW" ? [
		{
			base: 1000000000000n,
			label: "조원"
		},
		{
			base: 100000000n,
			label: "억원"
		},
		{
			base: 10000n,
			label: "만원"
		},
		{
			base: 1n,
			label: "원"
		}
	] : [
		{
			base: 1000000000000n,
			label: "조 달러"
		},
		{
			base: 1000000000n,
			label: "십억 달러"
		},
		{
			base: 1000000n,
			label: "백만 달러"
		},
		{
			base: 1n,
			label: "달러"
		}
	];
	let i = units.findIndex((u) => n >= u.base);
	if (i < 0) i = units.length - 1;
	const rounded = (base) => (n * 100n + base / 2n) / base;
	let scaled = rounded(units[i].base);
	while (i > 0 && scaled * units[i].base >= units[i - 1].base * 100n) {
		i--;
		scaled = rounded(units[i].base);
	}
	const fraction = (scaled % 100n).toString().padStart(2, "0").replace(/0+$/, "");
	return {
		compact: `${(scaled / 100n).toLocaleString("ko-KR")}${fraction ? "." + fraction : ""} ${units[i].label}`,
		exact: `${n.toLocaleString("ko-KR")} ${currency}`,
		raw: value,
		currency
	};
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmap-projection-views.css
function init_heatmap_projection_views() {
	return (init_heatmap_projection_views = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/heatmap-projection-views.css?v=7cbd01b4d17bd06a0fc301305c7203d6357a63d4b5a436cf1615a61974c5523e";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/HeatmapProjectionViews.tsx
function direction(value) {
	if (value === null || !/^[-+]?(?:0|[1-9]\d{0,5})(?:\.\d{1,12})?$/.test(value)) return null;
	return compareDecimalStrings(value.startsWith("+") ? value.slice(1) : value, "0");
}
function changeLabel(value) {
	const sign = direction(value);
	return sign === null ? "등락 미확인" : `${sign > 0 && !value.startsWith("+") ? "+" : ""}${value}%`;
}
function geometry(value) {
	if (direction(value) === null) return 0;
	const n = Number(value);
	return Number.isFinite(n) ? n : 0;
}
/** Controlled projections only. Caller owns source, filtering and selection lifecycle. */
function HeatmapProjectionViews({ model, presentation, onSelect, onKeyDown }) {
	const period = periodLabels[model.period];
	const currency = model.market === "kospi" || model.market === "kosdaq" ? "KRW" : "USD";
	const amount = (value) => value === null ? "시가총액 미확인" : heatmapCapitalization(value, model.market).compact;
	const button = (row) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("button", {
		className: "heatmap-projection-symbol",
		type: "button",
		"data-heatmap-symbol": row.symbol,
		"aria-pressed": model.selectedSymbol === row.symbol,
		onClick: (event) => onSelect(row.symbol, event.currentTarget),
		onKeyDown,
		children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("strong", { children: row.name }), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", { children: row.symbol })]
	});
	const extent = presentation === "chart" ? model.rows.reduce((max, row) => Math.max(max, Math.abs(geometry(row.changePct))), 0) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("section", {
		className: "heatmap-projection",
		"data-presentation": presentation,
		"aria-label": `${period} 등락 ${presentation === "table" ? "표" : "종목별 비교"}`,
		children: [presentation === "chart" && /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("p", {
			className: "heatmap-projection-note",
			children: [period, " 등락 비교 · 막대 길이는 같은 자료의 최대 절댓값 기준입니다. 시계열·캔들 차트가 아닙니다."]
		}), model.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("p", {
			role: "status",
			children: "표시할 종목이 없습니다."
		}) : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("div", {
			className: "heatmap-projection-scroll",
			role: "region",
			"aria-label": `${period} 등락 ${presentation === "table" ? "표" : "비교"} 스크롤 영역`,
			tabIndex: 0,
			children: presentation === "table" ? /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("table", {
				className: "heatmap-projection-table",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("caption", { children: [
						period,
						" 등락 · 시가총액 (",
						currency,
						")"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("th", {
							scope: "col",
							children: "종목"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("th", {
							scope: "col",
							children: [period, " 등락"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("th", {
							scope: "col",
							children: "시가총액"
						})
					] }) }),
					/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("tbody", { children: model.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("tr", {
						"data-selected": model.selectedSymbol === row.symbol,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("th", {
								scope: "row",
								children: button(row)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("td", { children: changeLabel(row.changePct) }),
							/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("td", { children: amount(row.marketCap) })
						]
					}, row.symbol)) })
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("ul", {
				className: "heatmap-projection-chart",
				children: model.rows.map((row) => {
					const sign = direction(row.changePct), value = geometry(row.changePct);
					const width = extent > 0 ? Math.min(50, Math.abs(value) / extent * 50) : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("li", {
						className: "heatmap-projection-row",
						"data-selected": model.selectedSymbol === row.symbol,
						children: [
							button(row),
							/* @__PURE__ */ (0, import_jsx_runtime$4.jsxs)("div", {
								className: "heatmap-projection-comparison",
								children: [/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
									className: "heatmap-projection-change",
									children: changeLabel(row.changePct)
								}), /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
									className: "heatmap-projection-track",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
										className: "heatmap-projection-bar",
										"data-direction": sign === null ? "unknown" : sign > 0 ? "up" : sign < 0 ? "down" : "flat",
										style: {
											left: `${value < 0 ? 50 - width : 50}%`,
											width: `${width}%`
										}
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$4.jsx)("span", {
								className: "heatmap-projection-amount",
								children: amount(row.marketCap)
							})
						]
					}, row.symbol);
				})
			})
		})]
	});
}
var import_jsx_runtime$4, periodLabels;
function init_HeatmapProjectionViews() {
	return (init_HeatmapProjectionViews = __esmMin((() => {
		init_portfolio();
		init_heatmap_projection_views();
		import_jsx_runtime$4 = require_jsx_runtime();
		periodLabels = {
			day: "일간",
			week: "주간",
			month: "월간",
			year: "연간"
		};
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmapColorBands.ts
/** Compare the original decimal, never a rounded number or a remapped daily return. */
function heatmapReturnBand(value) {
	if (value === null) return HEATMAP_COLOR_BANDS[7];
	const sign = compareDecimalStrings(value, "0");
	if (sign === 0) return HEATMAP_COLOR_BANDS[3];
	const magnitude = value.startsWith("-") ? value.slice(1) : value;
	const level = compareDecimalStrings(magnitude, "1") < 0 ? 0 : compareDecimalStrings(magnitude, "3") < 0 ? 1 : 2;
	return HEATMAP_COLOR_BANDS[sign > 0 ? 4 + level : 2 - level];
}
var bands, HEATMAP_COLOR_BANDS, HEATMAP_TILE_TEXT, HEATMAP_UNKNOWN_PATTERN;
function init_heatmapColorBands() {
	return (init_heatmapColorBands = __esmMin((() => {
		init_portfolio();
		bands = [
			{
				id: "down-strong",
				direction: "down",
				label: "≤−3%",
				description: "하락 · −3% 이하",
				color: "#486db1"
			},
			{
				id: "down-medium",
				direction: "down",
				label: "−3~−1%",
				description: "하락 · −3% 초과 −1% 이하",
				color: "#3b5f94"
			},
			{
				id: "down-weak",
				direction: "down",
				label: "−1~0%",
				description: "하락 · −1% 초과 0% 미만",
				color: "#334e75"
			},
			{
				id: "flat",
				direction: "flat",
				label: "0%",
				description: "보합 · 정확히 0%",
				color: "#242a28"
			},
			{
				id: "up-weak",
				direction: "up",
				label: "0~1%",
				description: "상승 · 0% 초과 1% 미만",
				color: "#733a40"
			},
			{
				id: "up-medium",
				direction: "up",
				label: "1~3%",
				description: "상승 · 1% 이상 3% 미만",
				color: "#963d46"
			},
			{
				id: "up-strong",
				direction: "up",
				label: "≥3%",
				description: "상승 · 3% 이상",
				color: "#bd3f4b"
			},
			{
				id: "unknown",
				direction: "unknown",
				label: "미확인",
				description: "등락 미확인 · 0% 보합이 아님",
				color: "#242a28"
			}
		];
		HEATMAP_COLOR_BANDS = Object.freeze(bands.map((band) => Object.freeze(band)));
		HEATMAP_TILE_TEXT = "#f5f5f5";
		HEATMAP_UNKNOWN_PATTERN = "repeating-linear-gradient(135deg,transparent 0,transparent 4px,#ffffff1a 4px,#ffffff1a 6px)";
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/MarketHeatmapLegend.tsx
/** The same exact-decimal StockPin display bands as every treemap tile. No supplier or value generation. */
function MarketHeatmapLegend({ periodLabel = "전일 대비", captured = false, sector, compact = false } = {}) {
	return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
		className: "market-map-legend",
		"data-legend-compact": compact ? "true" : void 0,
		role: "group",
		"aria-label": "히트맵 면적과 색상 안내",
		"aria-description": "색 단계는 StockPin 표시 규칙이며 공급자의 공식 등급이나 매매 신호가 아닙니다. 각 항목에서 경계 포함 방향을 확인할 수 있습니다.",
		children: [!compact && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", { children: [
			"면적 · 시가총액 / 색 · ",
			periodLabel,
			captured && " · 보관 종목 기준",
			sector && ` · ${sector}`
		] }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("div", {
			className: "market-map-legend-keys",
			role: "list",
			"aria-label": "등락 색상",
			children: HEATMAP_COLOR_BANDS.map((band) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("span", {
				role: "listitem",
				className: "market-map-legend-key",
				"data-direction": band.direction,
				"data-heatmap-band": band.id,
				"aria-label": band.description,
				title: band.description,
				children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("span", {
					className: "market-map-legend-swatch",
					"aria-hidden": "true",
					style: {
						backgroundColor: band.color,
						backgroundImage: band.id === "unknown" ? HEATMAP_UNKNOWN_PATTERN : "none"
					}
				}), band.label]
			}, band.id))
		})]
	});
}
var import_jsx_runtime$3;
function init_MarketHeatmapLegend() {
	return (init_MarketHeatmapLegend = __esmMin((() => {
		init_heatmapColorBands();
		import_jsx_runtime$3 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/HeatmapScopeSummary.tsx
/** Counts share the renderer's filtered rows and actual rectangles, not provider text. */
function HeatmapScopeSummary({ rendered, filtered, source, universe, sector, demo, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("p", {
		className: "market-source",
		"data-rendered-count": rendered,
		"data-filtered-count": filtered,
		"data-source-count": source,
		"data-universe-count": universe,
		"aria-label": "히트맵 표시 범위",
		children: compact ? /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("span", { children: [
			demo ? "시연용 예시 · 실제 시장 구성·등락 아님" : "공급자료 범위 · 시장 전체와 다를 수 있음",
			source < universe && " · 부분 자료",
			sector && ` · ${sector}`
		] }) : /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)(import_jsx_runtime$2.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("span", { children: [
				"표시 ",
				rendered,
				"종목"
			] }),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("span", { children: [
				sector ? `${sector} 범위` : "전체 선택 범위",
				" ",
				filtered,
				"종목"
			] }),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("span", { children: [
				"자료 ",
				source,
				"종목 / ",
				demo ? "예시 모집단" : "자료 모집단",
				" ",
				universe,
				"종목"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("small", {
				style: { display: "block" },
				children: "표시는 현재 형식에 렌더링된 종목 수입니다. 전체 범위는 선택한 시장·기간의 공급자료 기준이며 거래소 전체 검증과 다릅니다."
			})
		] })
	});
}
var import_jsx_runtime$2;
function init_HeatmapScopeSummary() {
	return (init_HeatmapScopeSummary = __esmMin((() => {
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmapSectors.ts
/** Sector weights share one admitted market/currency/time. Never merges indices. */
function heatmapSectors(rows) {
	const groups = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const group = groups.get(row.sector) ?? [];
		group.push(row);
		groups.set(row.sector, group);
	}
	const weights = [...groups].map(([sector, members], i) => ({
		symbol: String(i),
		name: sector,
		sector,
		changePct: null,
		marketCap: members.reduce((sum, row) => sum + BigInt(row.marketCap ?? "0"), 0n).toString()
	})).filter((row) => row.marketCap !== "0");
	return marketRectangles(weights).map((rect) => ({
		...rect,
		sector: rect.row.sector,
		tiles: marketRectangles(groups.get(rect.row.sector))
	}));
}
/** One admitted market, not a fabricated sector assignment. Tile rows stay original. */
function heatmapMarket(rows, label) {
	const tiles = marketRectangles(rows);
	return tiles.length ? [{
		sector: label,
		x: 0,
		y: 0,
		width: 100,
		height: 100,
		tiles
	}] : [];
}
function init_heatmapSectors() {
	return (init_heatmapSectors = __esmMin((() => {
		init_marketSnapshot();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmap-sectors.css
function init_heatmap_sectors() {
	return (init_heatmap_sectors = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/heatmap-sectors.css?v=3e2b74882ddea65aa0b26db63a8aeb7aaed4f21b0f4cd64c15c2b481eefce699";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/MarketHeatmap.tsx
/** Short display label only; keep the admitted provider label in provenance/help. */
function heatmapDisplaySourceLabel(label, market, personal) {
	return personal && market === "kospi" && label === "Npay 코스피 시장 공급자 명부 · 우선주 포함" ? "Npay 코스피 · 우선주 포함" : label;
}
function MarketHeatmap({ market, input, zoom: controlledZoom, personalInformation, marketFirst = false, viewMode, presentation = "heatmap", compact = false }) {
	const [now, setNow] = (0, import_react$1.useState)(() => (/* @__PURE__ */ new Date()).toISOString());
	(0, import_react$1.useEffect)(() => {
		const timer = setInterval(() => setNow((/* @__PURE__ */ new Date()).toISOString()), 6e4);
		return () => clearInterval(timer);
	}, []);
	const [sectorChoice, setSector] = (0, import_react$1.useState)(null);
	const [selected, setSelected] = (0, import_react$1.useState)(null), [focused, setFocused] = (0, import_react$1.useState)(null);
	const [hintSymbol, setHintSymbol] = (0, import_react$1.useState)(null);
	const hintAnchor = (0, import_react$1.useRef)(null);
	const dismissHint = () => {
		hintAnchor.current = null;
		setHintSymbol(null);
	};
	(0, import_react$1.useEffect)(() => {
		hintAnchor.current = null;
		setHintSymbol(null);
	}, [
		market,
		input,
		viewMode,
		presentation,
		controlledZoom?.sector,
		sectorChoice?.value
	]);
	const detailOpener = (0, import_react$1.useRef)(null), projectionOwner = (0, import_react$1.useRef)(null);
	const closeSelected = () => {
		setSelected(null);
		const old = detailOpener.current, symbol = selected?.slice(market.length + 1), owner = projectionOwner.current;
		const button = old?.isConnected ? old : owner?.isConnected ? [...owner.querySelectorAll("button[data-heatmap-symbol]")].find((candidate) => candidate.dataset.heatmapSymbol === symbol && candidate.closest("[data-heatmap-panel]") === owner) : void 0;
		if (button?.isConnected && !button.disabled) button.focus({ preventScroll: true });
	};
	function dismissSelected(event) {
		if (selected === null || event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing) return;
		event.preventDefault();
		event.stopPropagation();
		closeSelected();
	}
	let data;
	try {
		data = input == null ? null : parseMarketSnapshot(input, market, now);
	} catch {
		return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
			role: "alert",
			children: "시장 자료를 확인할 수 없습니다. 수치는 표시하지 않습니다."
		});
	}
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
		className: "market-empty",
		children: "시장 자료 미연결"
	});
	const breadth = marketBreadth(data), sectors = [...new Set(data.rows.map((row) => row.sector))].sort();
	const storedSector = controlledZoom ? controlledZoom.sector : sectorChoice?.market === market && sectors.includes(sectorChoice.value) ? sectorChoice.value : null;
	const sector = viewMode === "all" ? null : storedSector;
	const wholeMarket = marketFirst && (viewMode === "all" || viewMode === void 0 && !sector);
	const projection = buildHeatmapProjection(data, "day", sector, selected?.startsWith(market + ":") ? selected.slice(market.length + 1) : null);
	const rows = projection.rows, blocks = wholeMarket ? heatmapMarket(rows, MARKET_UNIVERSES.find((u) => u.id === market).label) : heatmapSectors(rows), rects = blocks.flatMap((block) => block.tiles);
	function zoom(value) {
		setSelected(null);
		setFocused(null);
		if (controlledZoom) controlledZoom.onChange(value);
		else setSector(value ? {
			market,
			value
		} : null);
	}
	const key = (symbol) => market + ":" + symbol, detail = rows.find((row) => key(row.symbol) === selected), tab = rects.find((rect) => key(rect.row.symbol) === focused)?.row.symbol ?? rects[0]?.row.symbol;
	const hintRow = rows.find((row) => key(row.symbol) === hintSymbol);
	function select(symbol, button) {
		dismissHint();
		detailOpener.current = button;
		projectionOwner.current = button.closest("[data-heatmap-panel]");
		setSelected(key(symbol));
	}
	function keyboard(event) {
		if (event.defaultPrevented || event.nativeEvent.isComposing) return;
		if (event.key === "Escape") {
			dismissSelected(event);
			return;
		}
		const buttons = [...event.currentTarget.closest(".market-sector-map").querySelectorAll("[data-heatmap-symbol]")], i = buttons.indexOf(event.currentTarget);
		const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : event.key === "ArrowRight" || event.key === "ArrowDown" ? (i + 1) % buttons.length : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (i + buttons.length - 1) % buttons.length : null;
		if (next !== null) {
			event.preventDefault();
			buttons[next]?.focus({ preventScroll: true });
		}
	}
	const sectorControls = /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(HeatmapSectorPicker, {
		sectors,
		value: sector,
		onChange: zoom
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [
		personalInformation,
		!compact && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
			className: "market-breadth",
			"aria-label": personalInformation ? "보관 종목 등락" : "시장 전체 등락",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["상승 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("b", { children: breadth.up })] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["하락 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("b", { children: breadth.down })] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["보합 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("b", { children: breadth.flat })] }),
				breadth.unknown > 0 && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["미확인 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("b", { children: breadth.unknown })] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: breadth.advancePct === null ? "전체 상승 비율 미확인" : `상승 비율 ${breadth.advancePct}%` })
			]
		}),
		viewMode === void 0 ? wholeMarket ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
			className: "market-heatmap-help",
			title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "업종별 보기" }),
			children: sectorControls
		}) : sectorControls : !wholeMarket && sectorControls,
		controlledZoom && sector && !sectors.includes(sector) && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
			role: "status",
			children: [
				sector,
				" · ",
				personalInformation ? "저장한 업종이 현재 분류 목록에 없음" : data.rows.length < data.universeSize ? "업종 미확인 · 구성 자료 불완전" : "업종 없음 · 현재 자료 기준",
				" · 확대 유지"
			]
		}),
		!compact && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketHeatmapLegend, {
			captured: !!personalInformation,
			sector
		}),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(HeatmapScopeSummary, {
			compact,
			rendered: presentation === "heatmap" ? rects.length : rows.length,
			filtered: rows.length,
			source: data.rows.length,
			universe: data.universeSize,
			sector,
			demo: data.sourceLabel.startsWith("StockPin 예시")
		}),
		presentation !== "heatmap" ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(HeatmapProjectionViews, {
			model: projection,
			presentation,
			onSelect: select,
			onKeyDown: dismissSelected
		}) : rects.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
			className: "market-sector-map",
			role: "group",
			"aria-label": `${MARKET_UNIVERSES.find((u) => u.id === market).label} 시가총액 히트맵`,
			children: blocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
				"aria-label": block.sector,
				"data-heatmap-sector": wholeMarket ? void 0 : block.sector,
				"data-market-whole": wholeMarket ? "true" : void 0,
				className: "market-sector-block",
				style: {
					left: `${block.x}%`,
					top: `${block.y}%`,
					width: `${block.width}%`,
					height: `${block.height}%`
				},
				children: [!wholeMarket && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("h3", {
					"aria-description": block.sector,
					children: block.sector
				}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
					type: "button",
					"aria-label": `${block.sector} ${sector ? "전체 보기" : "확대"}`,
					onClick: () => zoom(sector ? null : block.sector),
					children: sector ? "↙" : "확대 ↗"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
					className: "market-treemap",
					children: block.tiles.map((rect) => {
						const row = rect.row, band = heatmapReturnBand(row.changePct), sign = row.changePct === null ? null : compareDecimalStrings(row.changePct, "0");
						const change = row.changePct === null ? "등락 미확인" : `${sign === 1 ? "+" : ""}${row.changePct}%`;
						return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("button", {
							type: "button",
							"data-heatmap-symbol": row.symbol,
							"data-supplemental-tooltip": "true",
							"data-heatmap-band": band.id,
							"data-direction": sign === null ? "unknown" : sign === 1 ? "up" : sign === -1 ? "down" : "flat",
							"aria-pressed": selected === key(row.symbol),
							"aria-label": `${row.name} · ${row.sector} · ${change}`,
							"aria-description": `${MARKET_UNIVERSES.find((value) => value.id === market).label} · ${row.name} (${row.symbol})\n${row.sector}\n전일 대비 ${change}\n${data.sourceLabel.startsWith("StockPin 예시") ? "시연용 예시" : data.asOf}`,
							tabIndex: tab === row.symbol ? 0 : -1,
							onPointerEnter: (event) => {
								if (event.pointerType === "touch") return;
								hintAnchor.current = event.currentTarget;
								setHintSymbol(key(row.symbol));
							},
							onPointerLeave: (event) => {
								if (hintAnchor.current === event.currentTarget && event.currentTarget.ownerDocument.activeElement !== event.currentTarget) dismissHint();
							},
							onFocus: (event) => {
								setFocused(key(row.symbol));
								hintAnchor.current = event.currentTarget;
								setHintSymbol(key(row.symbol));
							},
							onBlur: (event) => {
								if (hintAnchor.current === event.currentTarget && !event.currentTarget.matches(":hover")) dismissHint();
							},
							onKeyDown: keyboard,
							onClick: (event) => select(row.symbol, event.currentTarget),
							style: {
								left: `${rect.x}%`,
								top: `${rect.y}%`,
								width: `${rect.width}%`,
								height: `${rect.height}%`,
								backgroundColor: band.color,
								color: HEATMAP_TILE_TEXT,
								backgroundImage: band.id === "unknown" ? HEATMAP_UNKNOWN_PATTERN : "none"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("strong", { children: market === "kospi" || market === "kosdaq" ? row.name : row.symbol }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: change })]
						}, row.symbol);
					})
				})]
			}, block.sector))
		}) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
			className: "market-empty",
			children: "표시할 시가총액 자료가 없습니다."
		}),
		compact && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketHeatmapLegend, {
			compact: true,
			captured: !!personalInformation,
			sector
		}),
		rows.some((row) => row.marketCap === null) && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
			className: "market-map-missing",
			children: [
				"시가총액 미확인 ",
				rows.filter((row) => row.marketCap === null).length,
				"종목은 면적에서 제외"
			]
		}),
		hintRow && hintAnchor.current?.isConnected && !detail && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(Tooltip, {
			anchor: hintAnchor,
			onDismiss: dismissHint,
			className: "market-heatmap-hint",
			children: [
				hintRow.name,
				" (",
				hintRow.symbol,
				")",
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
				hintRow.sector,
				" · ",
				MARKET_UNIVERSES.find((value) => value.id === market).label,
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
				"전일 대비 ",
				hintRow.changePct === null ? "미확인" : `${compareDecimalStrings(hintRow.changePct, "0") === 1 ? "+" : ""}${hintRow.changePct}%`,
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("br", {}),
				data.sourceLabel.startsWith("StockPin 예시") ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: "시연용 예시 · 실제 시세 아님" }) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("time", {
					dateTime: data.asOf,
					children: [new Intl.DateTimeFormat("ko-KR", {
						timeZone: "Asia/Seoul",
						year: "numeric",
						month: "2-digit",
						day: "2-digit",
						hour: "2-digit",
						minute: "2-digit",
						hourCycle: "h23"
					}).format(new Date(data.asOf)), " KST"]
				})
			]
		}),
		detail && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
			className: "market-stock-detail",
			"aria-label": "선택 종목 정보",
			onKeyDown: dismissSelected,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("h3", { children: [
					detail.name,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: detail.symbol })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(CloseButton, {
					label: "선택 종목 정보 닫기",
					onClick: closeSelected
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: detail.sector }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: [
					"시가총액 ",
					heatmapCapitalization(detail.marketCap, market).compact,
					detail.marketCap !== null && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("small", {
						style: {
							display: "block",
							overflowWrap: "anywhere"
						},
						children: ["정확값 ", heatmapCapitalization(detail.marketCap, market).exact]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["전일 대비 ", detail.changePct === null ? "미확인" : detail.changePct + "%"] }),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: "Esc로 닫기" })
			]
		}),
		compact && data.sourceLabel.startsWith("StockPin 예시") ? null : data.sourceLabel.startsWith("StockPin 예시") ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
			className: "market-source",
			children: [
				"시연용 예시 · 실제 구성·등락 아님 · 자료에 포함된 ",
				data.rows.length,
				"종목"
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
			className: "market-source",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
					href: data.sourceUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-description": data.sourceLabel,
					children: heatmapDisplaySourceLabel(data.sourceLabel, market, !!personalInformation)
				}),
				" · ",
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("time", {
					dateTime: data.asOf,
					children: [new Intl.DateTimeFormat("ko-KR", {
						timeZone: "Asia/Seoul",
						year: "numeric",
						month: "2-digit",
						day: "2-digit",
						hour: "2-digit",
						minute: "2-digit",
						hourCycle: "h23"
					}).format(new Date(data.asOf)), " KST"]
				}),
				" · ",
				personalInformation ? "수신" : "구성",
				" ",
				data.rows.length,
				"/",
				data.universeSize,
				"종목",
				Date.parse(now) - Date.parse(data.asOf) > 1296e5 && " · 기준시각 36시간 경과"
			]
		}) })
	] });
}
var import_react$1, import_jsx_runtime$1, MARKET_UNIVERSES;
function init_MarketHeatmap() {
	return (init_MarketHeatmap = __esmMin((() => {
		init_Tooltip();
		init_MarketHeatmapLegend();
		init_heatmapColorBands();
		init_HeatmapSectorPicker();
		init_HeatmapProjectionViews();
		init_IconButton();
		init_MarketNamedPanel();
		import_react$1 = require_react();
		init_portfolio();
		init_HeatmapScopeSummary();
		init_marketSnapshot();
		init_heatmapSectors();
		init_heatmap_sectors();
		import_jsx_runtime$1 = require_jsx_runtime();
		MARKET_UNIVERSES = [
			{
				id: "kospi",
				label: "코스피"
			},
			{
				id: "kosdaq",
				label: "코스닥"
			},
			{
				id: "sp500",
				label: "S&P 500"
			},
			{
				id: "nasdaq",
				label: "나스닥 종합"
			},
			{
				id: "nyse",
				label: "뉴욕 (NYSE)"
			}
		];
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/heatmap-preferences.ts
function validHeatmapPanelId(id) {
	return /^[A-Za-z0-9_-]{1,64}$/.test(id);
}
function valid(value) {
	if (!obj(value) || !exact(value, ["version", "panels"]) || value.version !== 1 || !Array.isArray(value.panels) || value.panels.length > 16) return false;
	const ids = /* @__PURE__ */ new Set();
	return value.panels.every((p) => {
		if (!obj(p) || !exact(p, [
			"id",
			"market",
			"period",
			"zooms"
		]) || typeof p.id !== "string" || !validHeatmapPanelId(p.id) || ids.has(p.id) || !(p.market === null || markets.includes(p.market)) || ![
			"day",
			"week",
			"month",
			"year"
		].includes(p.period) || !Array.isArray(p.zooms) || p.zooms.length > markets.length) return false;
		ids.add(p.id);
		const seen = /* @__PURE__ */ new Set();
		return p.zooms.every((z) => {
			if (!obj(z) || !exact(z, ["market", "sector"]) || !markets.includes(z.market) || seen.has(z.market) || typeof z.sector !== "string" || !z.sector.trim() || z.sector.length > 80 || /[\x00-\x1f\x7f]/.test(z.sector)) return false;
			seen.add(z.market);
			return true;
		});
	});
}
function readHeatmapPreferences(storage) {
	const empty = {
		version: 1,
		panels: []
	};
	try {
		if (!storage) return {
			raw: null,
			preferences: empty,
			writable: false
		};
		const raw = storage.getItem(HEATMAP_PREFERENCES_KEY);
		if (raw === null) return {
			raw,
			preferences: empty,
			writable: true
		};
		if (raw.length > MAX_RAW) return {
			raw,
			preferences: empty,
			writable: false
		};
		const value = JSON.parse(raw);
		return {
			raw,
			preferences: valid(value) ? value : empty,
			writable: valid(value)
		};
	} catch {
		return {
			raw: null,
			preferences: empty,
			writable: false
		};
	}
}
function writeHeatmapPreferences(storage, previous, preferences) {
	try {
		if (!storage || !previous.writable || !valid(preferences)) return { ok: false };
		const raw = JSON.stringify(preferences);
		if (raw.length > MAX_RAW || storage.getItem("stockpin.heatmap-ui.v1") !== previous.raw) return { ok: false };
		storage.setItem(HEATMAP_PREFERENCES_KEY, raw);
		if (storage.getItem("stockpin.heatmap-ui.v1") !== raw) return { ok: false };
		return {
			ok: true,
			read: {
				raw,
				preferences,
				writable: true
			}
		};
	} catch {
		return { ok: false };
	}
}
var HEATMAP_PREFERENCES_KEY, MAX_RAW, markets, exact, obj;
function init_heatmap_preferences() {
	return (init_heatmap_preferences = __esmMin((() => {
		HEATMAP_PREFERENCES_KEY = "stockpin.heatmap-ui.v1";
		MAX_RAW = 16384;
		markets = [
			"kospi",
			"kosdaq",
			"sp500",
			"nasdaq",
			"nyse"
		];
		exact = (v, keys) => Object.keys(v).sort().join(",") === keys.sort().join(",");
		obj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/HeatmapExplorer.tsx
function HeatmapExplorer({ available, sources, panels, preferenceStorage, periodSources }) {
	const [choice, setChoice] = (0, import_react.useState)("kospi");
	const [kr, setKr] = (0, import_react.useState)("kospi"), [us, setUs] = (0, import_react.useState)("sp500");
	if (panels) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentHeatmapPanels, {
		panels,
		sources,
		preferenceStorage,
		periodSources
	});
	if (!available.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "market-empty",
		children: "선택 가능한 시장 없음"
	});
	const canCompare = available.some((u) => u.id === "kospi") && available.some((u) => u.id === "sp500");
	const compare = choice === "compare" && canCompare;
	const selected = available.find((u) => u.id === choice)?.id ?? available[0].id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "market-heatmap-explorer",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "market-universe-choices",
				role: "group",
				"aria-label": "히트맵 시장 선택",
				children: [canCompare && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": compare,
					onClick: () => setChoice("compare"),
					children: "전체 · 한국/미국 비교"
				}), available.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": !compare && selected === u.id,
					"aria-label": u.label,
					onClick: () => setChoice(u.id),
					children: u.id === "nasdaq" ? "나스닥" : u.label
				}, u.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketNamedPanel, {
				className: "market-heatmap-help",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "히트맵 도움말" }),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "면적은 시가총액, 색은 전일 대비 등락입니다. 미확인 값은 상승·하락으로 해석하지 않습니다." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "한국/미국 비교는 동일 면적이며 국가별 시총 비중이 아닙니다." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "나스닥은 나스닥 종합(Nasdaq Composite)을 뜻하며 나스닥 100과 다릅니다. 실제 구성 여부와 기준시각은 각 자료 출처를 확인하세요." })
				]
			}),
			compare ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "market-heatmap-comparison",
				children: [{
					country: "한국",
					market: kr,
					options: ["kospi", "kosdaq"],
					set: setKr
				}, {
					country: "미국",
					market: us,
					options: [
						"sp500",
						"nasdaq",
						"nyse"
					],
					set: setUs
				}].map((panel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": `${panel.country} 히트맵 비교`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: panel.country }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "market-universe-choices",
							role: "group",
							"aria-label": `${panel.country} 비교 지수`,
							children: MARKET_UNIVERSES.filter((u) => panel.options.includes(u.id)).map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": panel.market === u.id,
								"aria-label": u.label,
								onClick: () => panel.set(u.id),
								children: u.id === "nasdaq" ? "나스닥" : u.label
							}, u.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketHeatmap, {
							market: panel.market,
							input: sources[panel.market]
						}, panel.market)
					]
				}, panel.country))
			}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketHeatmap, {
				market: selected,
				input: sources[selected]
			}, selected)
		]
	});
}
/** Separate renderer prevents the legacy daily map's labels from misrepresenting period data. */
function PeriodHeatmap({ market, period, supply, sector: storedSector, onZoom, viewMode, presentation = "heatmap", compact = false }) {
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detailOpener = (0, import_react.useRef)(null), projectionOwner = (0, import_react.useRef)(null);
	const closeSelected = () => {
		setSelected(null);
		const owner = projectionOwner.current, old = detailOpener.current;
		const button = old?.isConnected ? old : owner?.isConnected ? [...owner.querySelectorAll("button[data-heatmap-symbol]")].find((candidate) => candidate.dataset.heatmapSymbol === selected && candidate.closest("[data-heatmap-panel]") === owner) : void 0;
		if (button?.isConnected && !button.disabled) button.focus({ preventScroll: true });
	};
	function dismissSelected(event) {
		if (selected === null || event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing) return;
		event.preventDefault();
		event.stopPropagation();
		closeSelected();
	}
	let data;
	try {
		if (supply.period !== period || Object.keys(supply).sort().join(",") !== "period,snapshot") throw Error("period");
		data = parseMarketSnapshot(supply.snapshot, market, (/* @__PURE__ */ new Date()).toISOString());
	} catch {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			children: "기간별 시장 자료를 확인할 수 없습니다. 수치는 표시하지 않습니다."
		});
	}
	const sector = viewMode === "all" ? null : storedSector, wholeMarket = viewMode === "all";
	const sectors = [...new Set(data.rows.map((r) => r.sector))].sort(), projection = buildHeatmapProjection(data, period, sector, selected), rows = projection.rows, blocks = wholeMarket ? heatmapMarket(rows, MARKET_UNIVERSES.find((item) => item.id === market).label) : heatmapSectors(rows), detail = rows.find((r) => r.symbol === selected);
	function select(symbol, button) {
		detailOpener.current = button;
		projectionOwner.current = button.closest("[data-heatmap-panel]");
		setSelected(symbol);
	}
	function zoom(value) {
		setSelected(null);
		onZoom(value);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketHeatmapLegend, {
			periodLabel: `${PERIOD_LABELS[period]} 등락`,
			sector
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeatmapScopeSummary, {
			compact,
			rendered: presentation === "heatmap" ? blocks.reduce((sum, block) => sum + block.tiles.length, 0) : rows.length,
			filtered: rows.length,
			source: data.rows.length,
			universe: data.universeSize,
			sector,
			demo: data.sourceLabel.startsWith("StockPin 예시")
		}),
		!wholeMarket && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeatmapSectorPicker, {
			sectors,
			value: sector,
			onChange: zoom
		}),
		sector && !sectors.includes(sector) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "status",
			children: [
				sector,
				" · ",
				data.rows.length < data.universeSize ? "업종 미확인 · 구성 자료 불완전" : "업종 없음 · 현재 자료 기준",
				" · 확대 유지"
			]
		}),
		presentation !== "heatmap" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeatmapProjectionViews, {
			model: projection,
			presentation,
			onSelect: select,
			onKeyDown: dismissSelected
		}) : blocks.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "market-sector-map",
			role: "group",
			"aria-label": `${PERIOD_LABELS[period]} 시가총액 히트맵`,
			children: blocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": block.sector,
				className: "market-sector-block",
				"data-heatmap-sector": wholeMarket ? void 0 : block.sector,
				"data-market-whole": wholeMarket ? "true" : void 0,
				style: {
					left: `${block.x}%`,
					top: `${block.y}%`,
					width: `${block.width}%`,
					height: `${block.height}%`
				},
				children: [!wholeMarket && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: block.sector }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => zoom(sector ? null : block.sector),
					children: sector ? "전체 보기" : "확대"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "market-treemap",
					children: block.tiles.map((rect) => {
						const row = rect.row, band = heatmapReturnBand(row.changePct), sign = row.changePct === null ? null : compareDecimalStrings(row.changePct, "0"), change = row.changePct === null ? "등락 미확인" : `${sign === 1 ? "+" : ""}${row.changePct}%`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-heatmap-symbol": row.symbol,
							"data-heatmap-band": band.id,
							"data-direction": sign === null ? "unknown" : sign === 1 ? "up" : sign === -1 ? "down" : "flat",
							"aria-label": `${row.name} · ${row.sector} · ${PERIOD_LABELS[period]} ${change}`,
							"aria-pressed": selected === row.symbol,
							onClick: (event) => select(row.symbol, event.currentTarget),
							onKeyDown: dismissSelected,
							style: {
								left: `${rect.x}%`,
								top: `${rect.y}%`,
								width: `${rect.width}%`,
								height: `${rect.height}%`,
								backgroundColor: band.color,
								color: HEATMAP_TILE_TEXT,
								backgroundImage: band.id === "unknown" ? HEATMAP_UNKNOWN_PATTERN : "none"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: market === "kospi" || market === "kosdaq" ? row.name : row.symbol }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: change })]
						}, row.symbol);
					})
				})]
			}, block.sector))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "표시할 시가총액 자료가 없습니다." }),
		compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketHeatmapLegend, {
			compact: true,
			periodLabel: `${PERIOD_LABELS[period]} 등락`,
			sector
		}),
		rows.some((r) => r.marketCap === null) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: `시가총액 미확인 ${rows.filter((r) => r.marketCap === null).length}종목은 면적에서 제외` }),
		detail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "market-stock-detail",
			"aria-label": "선택 종목 정보",
			onKeyDown: dismissSelected,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					detail.name,
					" ",
					detail.symbol
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, {
					label: "선택 종목 정보 닫기",
					onClick: closeSelected
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: detail.sector }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"시가총액 ",
					heatmapCapitalization(detail.marketCap, market).compact,
					detail.marketCap !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
						style: {
							display: "block",
							overflowWrap: "anywhere"
						},
						children: ["정확값 ", heatmapCapitalization(detail.marketCap, market).exact]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					PERIOD_LABELS[period],
					" 등락 ",
					detail.changePct === null ? "미확인" : detail.changePct + "%"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Esc로 닫기" })
			]
		}),
		compact && data.sourceLabel.startsWith("StockPin 예시") ? null : data.sourceLabel.startsWith("StockPin 예시") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "market-source",
			children: [
				"시연용 예시 · 실제 구성·등락 아님 · 자료에 포함된 ",
				data.rows.length,
				"종목"
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "market-source",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: data.sourceUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					children: data.sourceLabel
				}),
				" · ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
					dateTime: data.asOf,
					children: data.asOf
				}),
				" · 구성 ",
				data.rows.length,
				"/",
				data.universeSize,
				"종목"
			]
		}) })
	] });
}
function browserStorage() {
	try {
		return typeof window === "undefined" ? void 0 : window.localStorage;
	} catch {
		return;
	}
}
/** Stable IDs are host-owned UI identifiers, never account IDs or names. */
function IndependentHeatmapPanels({ panels, sources, preferenceStorage, periodSources, personalInformation, panelActions, onClosePanel, marketFirst = false, compact = false }) {
	const [storage] = (0, import_react.useState)(() => preferenceStorage ?? browserStorage());
	const [state, setState] = (0, import_react.useState)(() => ({
		read: readHeatmapPreferences(storage),
		error: false
	}));
	const [viewModes, setViewModes] = (0, import_react.useState)({});
	const [presentations, setPresentations] = (0, import_react.useState)({});
	if (!(panels.length <= 16 && new Set(panels.map((p) => p.id)).size === panels.length && panels.every((p) => validHeatmapPanelId(p.id)))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		children: "히트맵 패널 ID 또는 개수를 확인하세요."
	});
	function preference(panel) {
		return state.read.preferences.panels.find((p) => p.id === panel.id) ?? {
			id: panel.id,
			market: panel.initialMarket && panel.available.some((m) => m.id === panel.initialMarket) ? panel.initialMarket : null,
			period: "day",
			zooms: []
		};
	}
	function headingBasis(panel) {
		const pref = preference(panel), market = panel.available.find((item) => item.id === pref.market)?.id;
		const unknown = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "market-heatmap-basis",
			children: "기준 미확인"
		});
		const unavailable = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "market-heatmap-basis",
			children: pref.period === "day" ? "자료 미연결" : `${PERIOD_LABELS[pref.period]} 자료 미연결`
		});
		if (!market) return unknown();
		let input = sources[market];
		if (pref.period !== "day") {
			const supply = periodSources?.[market]?.[pref.period];
			if (!supply) return unavailable();
			if (supply.period !== pref.period || Object.keys(supply).sort().join(",") !== "period,snapshot") return unknown();
			input = supply.snapshot;
		}
		if (input == null) return unavailable();
		try {
			const data = parseMarketSnapshot(input, market, (/* @__PURE__ */ new Date()).toISOString());
			if (data.sourceLabel.startsWith("StockPin 예시")) return compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "market-heatmap-basis",
				children: "예시 자료"
			});
			const label = new Intl.DateTimeFormat("sv-SE", {
				timeZone: "Asia/Seoul",
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
				hourCycle: "h23"
			}).format(new Date(data.asOf)).replaceAll("-", ".");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "market-heatmap-basis",
				children: ["기준 ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("time", {
					dateTime: data.asOf,
					children: [label, " KST"]
				})]
			});
		} catch {
			return unknown();
		}
	}
	function admitted(input, market) {
		try {
			if (input == null) return false;
			parseMarketSnapshot(input, market, (/* @__PURE__ */ new Date()).toISOString());
			return true;
		} catch {
			return false;
		}
	}
	function availablePeriods(market) {
		const periods = Object.keys(PERIOD_LABELS);
		if (!compact) return periods;
		if (!market) return [];
		return periods.filter((period) => {
			if (period === "day") return admitted(sources[market], market);
			const p = periodSources?.[market]?.[period];
			return p?.period === period && Object.keys(p).sort().join(",") === "period,snapshot" && admitted(p.snapshot, market);
		});
	}
	function availableMarkets(panel) {
		return compact ? panel.available.filter((item) => availablePeriods(item.id).length > 0) : panel.available;
	}
	function change(panel, patch) {
		const next = {
			...preference(panel),
			...patch
		};
		const preferences = {
			version: 1,
			panels: [...state.read.preferences.panels.filter((p) => p.id !== panel.id), next]
		};
		const result = writeHeatmapPreferences(storage, state.read, preferences);
		setState({
			read: result.read ?? {
				...state.read,
				preferences
			},
			error: !result.ok
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "market-heatmap-explorer",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "히트맵" }),
					panels.length === 1 && headingBasis(panels[0]),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketDataHelp, {
						label: "히트맵",
						floating: true,
						compact: false,
						summary: [
							"면적은 시가총액, 색은 선택 기간의 등락입니다.",
							"미연결 자료는 0이나 대체값이 아닙니다.",
							"선택 설정은 이 브라우저에 저장됩니다."
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "패널별 시장·기간 선택 · 면적은 시가총액 · 미확인 값은 0이 아닙니다. 나스닥은 나스닥 종합(Nasdaq Composite)입니다." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "시장·기간·확대 선택만 이 브라우저에 저장합니다. 자료는 저장하지 않으며 저장 확인에 실패하면 저장 여부는 미확인입니다. 선택은 현재 화면에 유지됩니다. 자동 삭제 기한은 없으며 사이트 데이터를 삭제하면 설정도 사라집니다." })]
					}),
					panelActions
				]
			}),
			state.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				children: "설정의 저장 여부를 확인하지 못했습니다. 선택은 현재 화면에 유지됩니다. 기존 저장 원문은 자동으로 초기화하지 않습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "market-heatmap-comparison",
				children: panels.map((panel) => {
					const pref = preference(panel), market = panel.available.some((m) => m.id === pref.market) ? pref.market : null;
					const sector = market ? pref.zooms.find((z) => z.market === market)?.sector ?? null : null;
					const viewMode = marketFirst ? viewModes[panel.id] ?? "sector" : void 0;
					const activeSector = viewMode === "all" ? null : sector;
					const onZoom = (value) => {
						if (market) change(panel, { zooms: [...pref.zooms.filter((z) => z.market !== market), ...value === null ? [] : [{
							market,
							sector: value
						}]] });
					};
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": `${panel.label} 히트맵`,
						"data-heatmap-panel": panel.id,
						"data-heatmap-compact": compact ? "true" : void 0,
						children: [
							(!compact || panels.length > 1) && (onClosePanel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "market-heatmap-panel-heading",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: panel.label }),
									panels.length > 1 && headingBasis(panel),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, {
										type: "button",
										label: `${panel.label} 닫기`,
										onClick: () => onClosePanel(panel.id)
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: panel.label }), panels.length > 1 && headingBasis(panel)] })),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "market-heatmap-panel-controls",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "heatmap-selector",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "시장" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleChoice, {
											label: `${panel.label} 시장`,
											value: market,
											placeholder: availableMarkets(panel).length ? "시장 선택 필요" : "선택 가능한 시장 없음",
											options: availableMarkets(panel).map((m) => ({
												value: m.id,
												label: m.id === "nasdaq" ? "나스닥" : m.label
											})),
											onChange: (value) => {
												const selected = availableMarkets(panel).find((m) => m.id === value);
												if (selected) change(panel, { market: selected.id });
											}
										})]
									}),
									compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "heatmap-area-note",
										"aria-label": "면적은 시가총액",
										children: "면적 · 시가총액"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "heatmap-selector heatmap-area-basis",
										role: "group",
										"aria-label": `${panel.label} 면적`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "면적" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "heatmap-control-value",
											children: "시가총액"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "heatmap-selector",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "색" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SingleChoice, {
											label: `${panel.label} 기간`,
											value: availablePeriods(market).includes(pref.period) ? pref.period : null,
											placeholder: "기간 자료 미연결",
											options: availablePeriods(market).map((p) => ({
												value: p,
												label: PERIOD_COLOUR_LABELS[p]
											})),
											onChange: (value) => {
												if (availablePeriods(market).includes(value)) change(panel, { period: value });
											}
										})]
									}),
									marketFirst && !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "heatmap-selector heatmap-grouping-selector",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "묶음" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "market-sector-choices",
											role: "group",
											"aria-label": `${panel.label} 보기 방식`,
											children: [{
												value: "all",
												label: "전체"
											}, {
												value: "sector",
												label: "섹터별"
											}].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": viewMode === option.value,
												onClick: () => setViewModes((previous) => ({
													...previous,
													[panel.id]: option.value
												})),
												children: option.label
											}, option.value))
										})]
									})
								]
							}),
							marketFirst && compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "market-heatmap-view-row",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "market-sector-choices",
									role: "group",
									"aria-label": `${panel.label} 보기 방식`,
									children: [{
										value: "all",
										label: "전체"
									}, {
										value: "sector",
										label: "섹터별"
									}].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": viewMode === option.value,
										onClick: () => setViewModes((previous) => ({
											...previous,
											[panel.id]: option.value
										})),
										children: option.label
									}, option.value))
								})
							}),
							marketFirst && !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "market-sector-choices",
								role: "group",
								"aria-label": `${panel.label} 표시 형식`,
								children: [
									{
										value: "heatmap",
										label: "히트맵"
									},
									{
										value: "table",
										label: "표"
									},
									{
										value: "chart",
										label: "등락 비교"
									}
								].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: !market,
									"aria-pressed": (presentations[panel.id] ?? "heatmap") === option.value,
									onClick: () => setPresentations((previous) => ({
										...previous,
										[panel.id]: option.value
									})),
									children: option.label
								}, option.value))
							}),
							activeSector && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"확대 고정 · ",
								activeSector,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onZoom(null),
									children: "전체 보기"
								})
							] }),
							activeSector && market && (pref.period === "day" ? sources[market] == null : periodSources?.[market]?.[pref.period] == null) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								children: "업종 미확인 · 자료 미연결"
							}),
							!market ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "시장 선택 필요 · 시장 추정 안 함" }) : pref.period === "day" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketHeatmap, {
								market,
								input: sources[market],
								personalInformation: personalInformation?.[market],
								marketFirst,
								viewMode,
								presentation: compact ? "heatmap" : presentations[panel.id] ?? "heatmap",
								compact,
								zoom: {
									sector,
									onChange: onZoom
								}
							}, market) : periodSources?.[market]?.[pref.period] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodHeatmap, {
								market,
								period: pref.period,
								supply: periodSources[market][pref.period],
								sector,
								onZoom,
								viewMode,
								presentation: compact ? "heatmap" : presentations[panel.id] ?? "heatmap",
								compact
							}, `${market}:${pref.period}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: `${PERIOD_LABELS[pref.period]} 자료 미연결` })
						]
					}, panel.id);
				})
			})
		]
	});
}
var import_react, import_jsx_runtime, PERIOD_LABELS, PERIOD_COLOUR_LABELS;
function init_HeatmapExplorer() {
	return (init_HeatmapExplorer = __esmMin((() => {
		init_MarketNamedPanel();
		init_HeatmapSectorPicker();
		init_HeatmapProjectionViews();
		import_react = require_react();
		init_SingleChoice();
		init_MarketDataHelp();
		init_IconButton();
		init_MarketHeatmap();
		init_MarketHeatmapLegend();
		init_heatmapColorBands();
		init_marketSnapshot();
		init_heatmapSectors();
		init_portfolio();
		init_HeatmapScopeSummary();
		init_heatmap_preferences();
		import_jsx_runtime = require_jsx_runtime();
		PERIOD_LABELS = {
			day: "일간",
			week: "주간",
			month: "월간",
			year: "연간"
		};
		PERIOD_COLOUR_LABELS = {
			day: "전일 대비 %",
			week: "주간 등락 %",
			month: "월간 등락 %",
			year: "연간 등락 %"
		};
	})))();
}
//#endregion
export { init_MarketHeatmap as a, MARKET_UNIVERSES as i, IndependentHeatmapPanels as n, init_HeatmapExplorer as r, HeatmapExplorer as t };
