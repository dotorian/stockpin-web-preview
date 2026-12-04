import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { _ as init_PublicReferenceLineChart, a as init_WebDemoMarketPanels, g as PublicReferenceLineChart, l as formatDecimal, n as MARKET_INDEX_ITEMS, r as MarketRegionIndexGroups, t as IndexMiniTrend } from "./WebDemoMarketPanels-CEmtuU76.js";
import { c as init_AppIcon, i as AppIcon } from "./tooltip-layout-CyQKX25P.js";
import { i as init_maximize_2, n as init_minimize_2, r as Maximize2, t as Minimize2 } from "./minimize-2-C7NURfRF.js";
import { n as init_WidgetMetricHelp, t as WidgetMetricHelp } from "./WidgetMetricHelp-Co4wh-ln.js";
import { i as init_chart_surface } from "./chartSurface-LU0FOvo_.js";
import { a as init_portfolio, i as decimalRatioPercent, r as compareDecimalStrings, t as addDecimalStrings } from "./portfolio-vaq7veGF.js";
import { n as isObservationDate } from "./publicObservationTime-C8VMPwCp.js";
import { _ as init_observations, a as readIndexHistory, c as init_krRead, d as init_read, f as readPersonalIndexSnapshot, g as kr_observations_default, h as init_kr_observations, i as projectIndexHistory, l as readKrIndexSnapshot, m as sox_observation_default, n as indexHistoryStart, o as init_soxRead, p as init_sox_observation, r as init_historyRead, s as readSoxSnapshot, t as INDEX_HISTORY_PERIODS, u as indexSnapshotComparison, v as observations_default } from "./historyRead-D0ZJlmRJ.js";
import { c as init_MarketNamedPanel, n as IconButton, r as init_IconButton, s as MarketNamedPanel, t as CloseButton } from "./IconButton-BEIOrUOp.js";
import { n as init_SingleChoice, t as SingleChoice } from "./SingleChoice-D4kv680_.js";
import { n as smoothChartPath, s as init_reference_rate_details, t as init_smoothChartPath } from "./smoothChartPath-Dm23wyO-.js";
//#region ../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/arrow-left-right.mjs
var __iconData, ArrowLeftRight;
function init_arrow_left_right() {
	return (init_arrow_left_right = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "arrow-left-right",
			size: 24,
			node: [
				["path", {
					d: "M8 3 4 7l4 4",
					key: "9rb6wj"
				}],
				["path", {
					d: "M4 7h16",
					key: "6tx8e3"
				}],
				["path", {
					d: "m16 21 4-4-4-4",
					key: "siv7j2"
				}],
				["path", {
					d: "M20 17H4",
					key: "h6l3hr"
				}]
			]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		ArrowLeftRight = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/indexComparison.ts
/** UI projection only: callers supply validated history; no supplier or storage access.
* Common endpoints are actual observations in BOTH series. Interior observations
* remain independent (never intersection-resampled, interpolated or forward-filled).
*/
function projectIndexComparison(histories, period, width = 640, height = 400) {
	const unsupported = (reason) => ({
		status: "unsupported",
		reason
	});
	const empty = (reason) => ({
		status: "empty",
		reason
	});
	if (!INDEX_HISTORY_PERIODS.some(([value]) => value === period) || !Number.isFinite(width) || !Number.isFinite(height) || width < 96 || height < 96) return unsupported("기간 또는 차트 크기를 확인해 주세요.");
	if (histories.length !== 2 || histories[0].id === histories[1].id || histories.some((h) => !allowed(h.id))) return unsupported("서로 다른 제공 지수 두 개만 비교할 수 있습니다.");
	try {
		for (const history of histories) {
			let previous = "";
			for (const row of history.observations) {
				if (!isObservationDate(row.date) || row.date <= previous) return unsupported("관측 날짜를 확인해 주세요.");
				previous = row.date;
				if (row.close !== null && (row.close.length > 32 || !/^(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.close) || compareDecimalStrings(row.close, "0") <= 0)) return unsupported("양수인 실제 관측값이 필요합니다.");
			}
		}
		const valid = histories.map((h) => h.observations.filter((r) => r.close !== null));
		if (valid.some((rows) => rows.length < 2)) return empty("비교할 실제 관측값이 부족합니다.");
		const end = valid.map((rows) => rows.at(-1).date).sort()[0], start = indexHistoryStart(end, period);
		if (histories.some((h) => !h.observations.length || h.observations[0].date > start)) return empty("선택한 달력 기간의 자료가 부족합니다.");
		const otherDates = new Set(valid[1].map((r) => r.date));
		const common = valid[0].filter((r) => r.date >= start && r.date <= end && otherDates.has(r.date));
		if (common.length < 2) return empty("같은 날짜에 실제 값이 있는 공통 관측일이 부족합니다.");
		const commonStart = common[0].date, commonEnd = common.at(-1).date;
		const rawSeries = histories.map((history, i) => {
			const rows = history.observations.filter((r) => r.date >= commonStart && r.date <= commonEnd);
			const baseline = valid[i].find((r) => r.date === commonStart).close;
			return {
				history,
				rows,
				points: valid[i].filter((r) => r.date >= commonStart && r.date <= commonEnd).map((row) => {
					const delta = addDecimalStrings(row.close, "-" + baseline), normalizedPct = decimalRatioPercent(delta, baseline);
					const normalizedValue = Number(delta) / Number(baseline) * 100;
					if (normalizedPct === null || !Number.isFinite(normalizedValue)) throw Error("ratio");
					const sign = compareDecimalStrings(delta, "0");
					return {
						date: row.date,
						value: row.close,
						displayRaw: row.displayRaw,
						delta,
						normalizedPct,
						normalizedValue,
						direction: sign > 0 ? "gain" : sign < 0 ? "loss" : "flat"
					};
				})
			};
		});
		const values = rawSeries.flatMap((s) => s.points.map((p) => p.normalizedValue));
		const minimum = Math.min(0, ...values), maximum = Math.max(0, ...values), span = maximum - minimum;
		const y = (v) => span === 0 ? height / 2 : height - 24 - (v - minimum) / span * (height - 48);
		const series = rawSeries.map(({ history, rows, points }) => {
			const projected = points.map((p) => ({
				...p,
				x: 24 + (Date.parse(p.date) - Date.parse(commonStart)) / (Date.parse(commonEnd) - Date.parse(commonStart)) * (width - 48),
				y: y(p.normalizedValue)
			}));
			if (projected.some((p) => !Number.isFinite(p.x) || !Number.isFinite(p.y))) throw Error("coordinates");
			const explicit = new Set(rows.map((r) => r.date));
			const segments = [];
			for (const point of projected) {
				const prior = segments.at(-1)?.at(-1);
				let gap = false;
				if (prior) for (let day = Date.parse(prior.date) + DAY; day < Date.parse(point.date); day += DAY) {
					const date = new Date(day), key = date.toISOString().slice(0, 10);
					if (date.getUTCDay() !== 0 && date.getUTCDay() !== 6 || explicit.has(key)) {
						gap = true;
						break;
					}
				}
				if (!prior || gap) segments.push([]);
				segments.at(-1).push(point);
			}
			return {
				id: history.id,
				series: history.series,
				rows,
				points: projected,
				segments,
				source: {
					url: history.url,
					provider: history.provider ?? "FRED",
					receivedAt: history.receivedAt,
					firstDate: history.observations[0].date,
					latestDate: history.observations.at(-1).date,
					rawSha256: history.rawSha256,
					sources: history.sources,
					currentObservation: history.currentObservation
				}
			};
		});
		return {
			status: "ready",
			start,
			end,
			commonStart,
			commonEnd,
			width,
			height,
			baselineY: y(0),
			minimum,
			maximum,
			series: [series[0], series[1]]
		};
	} catch {
		return unsupported("비교 비율을 안전하게 계산할 수 없습니다.");
	}
}
var INDEX_COMPARISON_IDS, DAY, allowed;
function init_indexComparison() {
	return (init_indexComparison = __esmMin((() => {
		init_portfolio();
		init_historyRead();
		INDEX_COMPARISON_IDS = [
			"kospi",
			"kosdaq",
			"kospi200",
			"nasdaq",
			"sp500",
			"dowjones",
			"sox"
		];
		DAY = 864e5;
		allowed = (id) => INDEX_COMPARISON_IDS.some((value) => value === id);
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/comparison.css
function init_comparison() {
	return (init_comparison = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/personal-index-snapshots/comparison.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/IndexComparisonView.tsx
/** Mount only after the parent explicitly enables comparison. No dialog ownership. */
function IndexComparisonView({ primary, period, expanded = false }) {
	const help = (0, import_react$2.useId)(), gradient = (0, import_react$2.useId)();
	const histories = (0, import_react$2.useMemo)(() => INDEX_COMPARISON_IDS.map((id) => ({
		id,
		history: readIndexHistory(id)
	})), []);
	const available = histories.filter((entry) => entry.id !== primary.id && entry.history !== null && projectIndexComparison([primary, entry.history], period).status === "ready");
	const [selected, setSelected] = (0, import_react$2.useState)(""), [hover, setHover] = (0, import_react$2.useState)("");
	const secondary = available.find((entry) => entry.id === selected)?.history ?? available[0]?.history;
	const chart = secondary ? projectIndexComparison([primary, secondary], period) : null;
	const dates = chart?.status === "ready" ? [...new Set(chart.series.flatMap((s) => s.points.map((p) => p.date)))].sort() : [];
	const active = dates.includes(hover) ? hover : dates.at(-1);
	const axis = chart?.status === "ready" ? [.../* @__PURE__ */ new Set([
		chart.maximum,
		0,
		chart.minimum
	])].map((value) => ({
		value,
		y: value === 0 ? chart.baselineY : chart.series.flatMap((s) => s.points).find((p) => p.normalizedValue === value).y
	})) : [];
	const zeroCrowded = chart?.status === "ready" && axis.some((tick) => tick.value !== 0 && Math.abs(tick.y - chart.baselineY) / chart.height < .12);
	const unavailable = histories.filter((entry) => entry.id !== primary.id && !available.some((candidate) => candidate.id === entry.id));
	return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("section", {
		className: "index-comparison",
		"data-index-comparison": true,
		"aria-label": `${label(primary)} 지수 비교`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
				className: "index-comparison-toolbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("span", {
						className: "index-comparison-primary",
						children: label(primary)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(AppIcon, {
						icon: ArrowLeftRight,
						size: 16
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(SingleChoice, {
						label: "비교 지수",
						value: secondary?.id ?? null,
						options: available.map(({ history }) => ({
							value: history.id,
							label: label(history)
						})),
						placeholder: "비교 가능한 자료 없음",
						onChange: (value) => {
							if (available.some((entry) => entry.id === value)) {
								setSelected(value);
								setHover("");
							}
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(WidgetMetricHelp, {
						label: "지수 비교 기준",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "공통 기준일의 두 실제 관측값을 각각 0%로 놓고 (해당일 값 − 기준값) ÷ 기준값 × 100으로 비교합니다. 단위는 %이며 원통화 가격의 동축 비교가 아닙니다. 배당·환율을 반영한 투자 수익률이 아닌 지수 값의 변화율입니다." }),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "두 지수 중 이른 마지막 실제 관측일 기준 달력 1주(끝일 포함 7일)·1개월·3개월·1년입니다. 기간 안에서 두 실제 값이 함께 있는 최초·마지막 날짜를 공통 시작·끝으로 사용합니다. 기간 전체 자료가 부족하면 선택할 수 없습니다." }),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "두 선은 동일한 범위 제한 곡선입니다. 실선·점선은 지수 구분이며 끊긴 구간은 미제공 자료입니다. 정상 미관측 주말만 연결하고 평일 누락·명시 결측은 연결하지 않습니다. 보간·이전값 채우기·가짜 가격은 없습니다. 실제 관측점과 원문은 모두 보존합니다." }),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", { children: "표시 변화율은 정확한 소수 계산 후 소수 둘째 자리 반올림, 차트 좌표는 정확한 차액을 바탕으로 한 근사값입니다. 일별 관측이며 공식 종가시각·실시간 공급으로 단정하지 않습니다." }),
							[primary, ...secondary ? [secondary] : []].map((h) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", { children: [
									label(h),
									" · ",
									h.id,
									" · ",
									h.series,
									" · ",
									h.provider ?? "FRED",
									" · 원문 ",
									h.observations[0]?.date,
									"–",
									h.observations.at(-1)?.date,
									" · 수신 ",
									h.receivedAt
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("a", {
									href: h.url,
									target: "_blank",
									rel: "noopener noreferrer",
									referrerPolicy: "no-referrer",
									children: [h.series, " 출처"]
								}),
								h.currentObservation && /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", { children: [
									"목록 현재값 ",
									h.currentObservation.date,
									" · ",
									h.currentObservation.value,
									" pt는 이 일별 이력과 별도이며 비교에 추가하지 않습니다."
								] })
							] }, h.id))
						]
					})
				]
			}),
			unavailable.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(MarketNamedPanel, {
				className: "index-comparison-unavailable",
				title: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(import_jsx_runtime$3.Fragment, { children: "이 기간에 비교할 수 없는 지수" }),
				children: unavailable.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("button", {
					type: "button",
					disabled: true,
					children: [names[entry.id], " · 자료 부족"]
				}, entry.id))
			}),
			chart?.status === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(import_jsx_runtime$3.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("p", {
					className: "index-comparison-dates",
					children: [
						"공통 기준일 ",
						chart.commonStart,
						" = 0% · 비교 끝 ",
						chart.commonEnd
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("ul", {
					className: "index-comparison-legend",
					children: chart.series.map((series, i) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("li", {
						"data-line": i,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("span", {
								className: "index-comparison-swatch",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("span", { children: [
								label(series),
								" · ",
								i === 0 ? "실선" : "점선"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("strong", {
								"data-direction": series.points.at(-1).direction,
								children: pct(series.points.at(-1))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("small", { children: ["원문 마지막 ", series.source.latestDate] })
						]
					}, series.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("output", {
					id: help,
					className: "index-comparison-tooltip",
					"aria-live": "polite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("time", { children: active }), chart.series.map((series) => {
						const p = series.points.find((point) => point.date === active);
						return /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("span", { children: [
							label(series),
							" · ",
							p ? /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)(import_jsx_runtime$3.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("span", { children: [p.value, " pt"] }),
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("strong", {
									"data-direction": p.direction,
									children: pct(p)
								})
							] }) : "미제공"
						] }, series.id);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
					className: "index-comparison-plot",
					"data-expanded": expanded,
					children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("svg", {
						className: "reference-rate-detail-chart index-comparison-chart",
						viewBox: "0 0 640 400",
						preserveAspectRatio: "none",
						role: "img",
						tabIndex: 0,
						"aria-label": "두 지수 변화율 비교 · 좌우 화살표와 Home End로 실제 날짜 탐색",
						"aria-describedby": help,
						onPointerMove: (event) => {
							const svg = event.currentTarget, ctm = svg.getScreenCTM();
							if (!ctm) return;
							const p = svg.createSVGPoint();
							p.x = event.clientX;
							p.y = event.clientY;
							const x = p.matrixTransform(ctm.inverse()).x;
							const points = chart.series.flatMap((series) => series.points);
							setHover(points.reduce((a, b) => Math.abs(a.x - x) < Math.abs(b.x - x) ? a : b).date);
						},
						onKeyDown: (event) => {
							if (![
								"ArrowLeft",
								"ArrowRight",
								"Home",
								"End"
							].includes(event.key)) return;
							event.preventDefault();
							const at = dates.indexOf(active);
							const next = event.key === "Home" ? 0 : event.key === "End" ? dates.length - 1 : Math.max(0, Math.min(dates.length - 1, at + (event.key === "ArrowLeft" ? -1 : 1)));
							setHover(dates[next]);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("linearGradient", {
								id: gradient,
								x1: "0",
								x2: "0",
								y1: "0",
								y2: "400",
								gradientUnits: "userSpaceOnUse",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("stop", {
										offset: "0%",
										stopColor: "var(--gain, #e05a5a)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("stop", {
										offset: `${chart.baselineY / 4}%`,
										stopColor: "var(--gain, #e05a5a)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("stop", {
										offset: `${chart.baselineY / 4}%`,
										stopColor: "var(--loss, #5a7fe0)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("stop", {
										offset: "100%",
										stopColor: "var(--loss, #5a7fe0)"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("line", {
								className: "index-comparison-zero",
								x1: "24",
								x2: "616",
								y1: chart.baselineY,
								y2: chart.baselineY
							}),
							chart.series.map((series, i) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("g", {
								"data-comparison-series": series.id,
								"data-line": i,
								children: [series.segments.map((segment, j) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("path", {
									d: smoothChartPath(segment),
									fill: "none",
									stroke: `url(#${gradient})`,
									strokeWidth: "2",
									strokeDasharray: i === 1 ? "7 5" : void 0
								}, j)), series.points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("circle", {
									cx: p.x,
									cy: p.y,
									r: active === p.date ? 4 : 2,
									"data-active": active === p.date,
									style: { fill: p.direction === "gain" ? "var(--gain, #e05a5a)" : p.direction === "loss" ? "var(--loss, #5a7fe0)" : "var(--text-muted, #89929c)" },
									children: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("title", { children: `${series.series} · ${p.date} · ${p.value} pt · ${pct(p)}` })
								}, p.date))]
							}, series.id))
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("div", {
						className: "index-comparison-axis",
						role: "group",
						"aria-label": "변화율 축",
						children: axis.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("span", {
							className: "index-comparison-axis-tick",
							"data-value": tick.value,
							"data-y": tick.y,
							"data-zero-crowded": tick.value === 0 && zeroCrowded,
							style: { top: `${tick.y / chart.height * 100}%` },
							"aria-description": `${tick.value}%`,
							children: axisPercent(tick.value)
						}, tick.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", {
					className: "personal-index-history-axis",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("time", { children: chart.commonStart }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("time", { children: chart.commonEnd })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(MarketNamedPanel, {
					className: "reference-detail-values",
					title: /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)(import_jsx_runtime$3.Fragment, { children: "날짜별 원문 값" }),
					children: chart.series.map((series) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("h4", { children: series.series }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("ul", { children: series.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime$3.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("time", { children: row.date }), /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("span", { children: row.close === null ? "결측" : `${row.close} pt` })] }, row.date)) })] }, series.id))
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime$3.jsx)("p", {
				role: "status",
				children: chart?.status === "empty" || chart?.status === "unsupported" ? chart.reason : "선택한 기간에 비교 가능한 공통 자료가 없습니다."
			})
		]
	});
}
var import_react$2, import_jsx_runtime$3, names, label, axisPercent, pct;
function init_IndexComparisonView() {
	return (init_IndexComparisonView = __esmMin((() => {
		init_MarketNamedPanel();
		import_react$2 = require_react();
		init_arrow_left_right();
		init_AppIcon();
		init_SingleChoice();
		init_WidgetMetricHelp();
		init_smoothChartPath();
		init_historyRead();
		init_indexComparison();
		init_comparison();
		import_jsx_runtime$3 = require_jsx_runtime();
		names = {
			kospi: "코스피",
			kosdaq: "코스닥",
			kospi200: "코스피200",
			nasdaq: "나스닥종합",
			sp500: "S&P500",
			dowjones: "다우존스",
			sox: "필라델피아반도체"
		};
		label = (history) => names[history.id] ?? history.series;
		axisPercent = (value) => value === 0 ? "0%" : `${value > 0 ? "+" : ""}${Math.abs(value) < .01 || Math.abs(value) >= 1e4 ? value.toExponential(2) : value.toFixed(2).replace(/\.?0+$/, "")}%`;
		pct = (point) => point.normalizedPct === "0" && point.delta !== "0" ? `${point.direction === "loss" ? "-" : "+"}0.01% 미만` : `${point.direction === "gain" ? "+" : ""}${point.normalizedPct}%`;
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/index-detail-viewport.css
function init_index_detail_viewport() {
	return (init_index_detail_viewport = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/personal-index-snapshots/index-detail-viewport.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/indexMiniAverage.ts
/** Derived from admitted history only. Sum and division remain rational BigInts;
* only the final SVG coordinate is Number. No observations are manufactured.
* Eight decimal places are a display limit, not a replacement source value.
*/
function projectIndexMiniAverage(history) {
	const observed = history.observations.filter((row) => row.close !== null);
	const last = observed.at(-1);
	if (!last || observed.length < 2) return null;
	const end = last.date, start = indexHistoryStart(end, "7d");
	const rows = observed.filter((row) => row.date >= start && row.date <= end);
	if (rows.length < 2) return null;
	const chart = projectIndexHistory(history, "1m", 96, 32);
	if (!chart) return null;
	const count = rows.length, n = BigInt(count), total = rows.reduce((sum, row) => sum + scaled(row.close), 0n);
	const exact = total % n === 0n, value = decimal(total / n + (total % n * 2n >= n ? 1n : 0n)), sum = decimal(total);
	const min = scaled(chart.minimum), max = scaled(chart.maximum);
	return {
		start,
		end,
		count,
		sum,
		value,
		exact,
		rows,
		x1: 2,
		x2: 94,
		y: max === min ? 16 : 30 - Number((total - min * n) * 28000n / ((max - min) * n)) / 1e3,
		title: `최근 1주 산술평균 · ${start}–${end} (끝 실제 관측일 포함 7달력일) · 실제 ${count}개 관측 · ${exact ? "" : "약 "}${value} pt · 정확한 산식 ${sum} ÷ ${count} pt · null·미관측일 제외, 채움 없음 · 현재 지수·공식 등급이 아닌 파생값 · ${history.provider ?? "FRED"} · ${history.series} · 출처 ${history.url} · 수신 ${history.receivedAt}`
	};
}
/** An opt-in reference-inclusive axis. The legacy7d function and detail projection stay unchanged. */
function projectIndexMiniReferences(history) {
	try {
		let previous = "";
		for (const row of history.observations) {
			indexHistoryStart(row.date, "7d");
			if (row.date <= previous || row.close !== null && (typeof row.close !== "string" || row.close.length > 32 || !/^[1-9]\d*(?:\.\d{1,8})?$/.test(row.close))) return null;
			previous = row.date;
		}
		const original = projectIndexHistory(history, "1m", 96, 32);
		if (!original) return null;
		const observed = history.observations.filter((row) => row.close !== null), end = observed.at(-1).date;
		const weekly = projectIndexMiniAverage(history);
		const rational = [];
		const averages = [];
		for (const period of ["3m", "7d"]) {
			const start = indexHistoryStart(end, period), rows = observed.filter((row) => row.date >= start && row.date <= end);
			if (!(period === "7d" ? weekly !== null : history.observations[0].date <= start && rows.length >= 2)) {
				averages.push({
					period,
					status: "insufficient",
					start,
					end,
					count: rows.length,
					value: null,
					sum: null,
					unit: "pt",
					title: `${period === "3m" ? "3개월" : "1주"} 평균 자료 부족 · ${start}–${end} · 실제 ${rows.length}개 관측 · 단위 pt · 없는 관측은 채우지 않음`
				});
				continue;
			}
			const count = BigInt(rows.length), total = rows.reduce((sum, row) => sum + scaled(row.close), 0n);
			const exact = total % count === 0n, value = period === "7d" ? weekly.value : decimal(total / count + (total % count * 2n >= count ? 1n : 0n)), sum = period === "7d" ? weekly.sum : decimal(total);
			const title = period === "7d" ? weekly.title : `최근 3개월 산술평균 · ${start}–${end} (달력 기념일 포함) · 실제 ${rows.length}개 관측 · ${exact ? "" : "약 "}${value} pt · 정확한 산식 ${sum} ÷ ${rows.length} pt · null·미관측일 제외, 채움 없음 · ${history.provider ?? "FRED"} · ${history.series} · 출처 ${history.url} · 수신 ${history.receivedAt}`;
			const window = {
				period,
				status: "observations",
				start,
				end,
				count: rows.length,
				value,
				sum,
				unit: "pt",
				title
			};
			averages.push(window);
			rational.push({
				period,
				total,
				count,
				window
			});
		}
		let lo = {
			n: scaled(original.minimum),
			d: 1n
		}, hi = {
			n: scaled(original.maximum),
			d: 1n
		};
		for (const mean of rational) {
			const value = {
				n: mean.total,
				d: mean.count
			};
			if (value.n * lo.d < lo.n * value.d) lo = value;
			if (value.n * hi.d > hi.n * value.d) hi = value;
		}
		const span = hi.n * lo.d - lo.n * hi.d;
		const y = (n, d = 1n) => span === 0n ? 16 : 30 - Number((n * lo.d - lo.n * d) * hi.d * 28000n / (d * span)) / 1e3;
		const points = original.points.map((point) => ({
			...point,
			y: y(scaled(point.value))
		}));
		const coordinates = new Map(original.points.map((point, i) => [`${point.x},${point.y}`, `${points[i].x},${points[i].y}`]));
		const segments = original.segments.map((segment) => segment.split(" ").map((key) => {
			const point = coordinates.get(key);
			if (point === void 0) throw Error("SOURCE_SEGMENT_MISMATCH");
			return point;
		}).join(" "));
		const lines = rational.map((mean) => ({
			period: mean.period,
			x1: 2,
			x2: 94,
			y: y(mean.total, mean.count),
			title: mean.window.title,
			value: mean.window.value,
			unit: "pt",
			start: mean.window.start,
			end: mean.window.end,
			count: mean.window.count
		}));
		if ([...points, ...lines].some((point) => !Number.isFinite(point.y) || point.y < 2 || point.y > 30)) return null;
		return {
			chart: {
				...original,
				points,
				segments
			},
			averages,
			lines,
			domain: {
				minimum: {
					numerator: lo.n.toString(),
					denominator: lo.d.toString()
				},
				maximum: {
					numerator: hi.n.toString(),
					denominator: hi.d.toString()
				}
			}
		};
	} catch {
		return null;
	}
}
var SCALE, scaled, decimal;
function init_indexMiniAverage() {
	return (init_indexMiniAverage = __esmMin((() => {
		init_historyRead();
		SCALE = 100000000n;
		scaled = (value) => {
			const [whole, tail = ""] = value.split(".");
			return BigInt(whole) * SCALE + BigInt(tail.padEnd(8, "0"));
		};
		decimal = (value) => {
			const whole = value / SCALE, tail = (value % SCALE).toString().padStart(8, "0").replace(/0+$/, "");
			return `${whole}${tail ? "." + tail : ""}`;
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/IndexHistoryMiniView.tsx
/** The original monthly mini and button contract, with an opt-in derived line. */
function IndexHistoryMiniView({ history, label, onOpen }) {
	const projection = projectIndexMiniReferences(history);
	if (!projection) return null;
	const { chart, lines, averages } = projection;
	const observationLabel = history.provider === "Npay" || history.id === "sox" ? "일별 지수 관측값" : "일별 종가";
	const meanTitle = ` · ${averages.map((mean) => mean.title).join(" · ")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("dd", {
		className: "web-demo-index-trend personal-index-history-mini",
		"data-direction": chart.direction === "up" ? "gain" : chart.direction === "down" ? "loss" : "flat",
		children: /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("button", {
			type: "button",
			"data-index-history-entry": history.id,
			"aria-haspopup": "dialog",
			"aria-label": `${label} 상세 추이`,
			"aria-description": `${label} · ${chart.start}–${chart.end} · ${observationLabel} · 상세 추이${meanTitle}`,
			onClick: (event) => onOpen(event.currentTarget),
			children: /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)(IndexMiniTrend, {
				alignStart: true,
				smooth: true,
				label,
				title: `${history.series} · ${chart.start}–${chart.end} · 실제 ${observationLabel} · 가로 점선은 실제 관측 3개월·1주 산술평균(충분한 기간만) · 짧은 연결 점선은 미제공 구간 · 가격 생성 없음${meanTitle}`,
				segments: chart.segments,
				points: chart.points,
				meanLines: lines
			})
		})
	});
}
var import_jsx_runtime$2;
function init_IndexHistoryMiniView() {
	return (init_IndexHistoryMiniView = __esmMin((() => {
		init_WebDemoMarketPanels();
		init_indexMiniAverage();
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/IndexHistoryView.tsx
function SoxCaptureNote({ history }) {
	const current = history.currentObservation, last = history.observations.at(-1);
	if (!current || !last) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
		"목록 현재값: Nasdaq · SOX · ",
		current.date,
		" Last ",
		current.value,
		" pt · 수신 ",
		current.receivedAt,
		". 추이: FRED · NASDAQSOX · ",
		last.date,
		"까지 · 마지막 일별 관측값 ",
		last.close,
		" pt. 서로 다른 날짜의 자료이며 Last를 일별 이력에 추가·대체하지 않습니다. 정확한 기준시각·장상태·지연·공식 종가 여부·목록 등락은 미확인입니다. ",
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
			href: current.source,
			target: "_blank",
			rel: "noopener noreferrer",
			referrerPolicy: "no-referrer",
			children: "Nasdaq 현재값 출처"
		})
	] });
}
function IndexHistoryNote({ history }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(SoxCaptureNote, { history }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
			history.provider ?? "FRED",
			" · ",
			history.series,
			" · ",
			observationLabel(history),
			" · 단위 pt"
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
			"원문 관측일 ",
			history.observations[0].date,
			"–",
			history.observations.at(-1).date,
			" · 수신 ",
			history.receivedAt
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
			"작은 추이: 최근 달력 1개월. 상세: 1주(끝일 포함 7일), 달력 1·3개월",
			history.provider === "Npay" ? " · 1년은 자료 부족으로 비활성" : "·1년",
			". 각 지수의 마지막 관측일 기준입니다."
		] }),
		history.provider === "Npay" && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "Npay 원문은 날짜만 제공합니다. 정확한 관측시각·거래소 공식 종가 산출시각은 미확인입니다. 현재값 공급자의 20:15를 이력의 공식 종가시각으로 해석하지 않습니다. 1년 자료 부족으로 해당 기간은 비활성입니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "가로축은 실제 달력 날짜, 세로축은 기간 내 지수 범위(0부터 시작하지 않음)입니다. 목록 작은 추이는 범위를 넘지 않는 곡선이며, 상세는 환율과 같은 공통 차트에서 실제 관측점을 직선으로 잇습니다. 관측이 없는 주말은 연결하며, 원문 결측·알 수 없는 평일 누락은 얇은 점선으로 구분합니다. 미제공 가격은 생성하지 않으며 휴장으로 단정하지 않습니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "목록의 얇은 중립 점선은 마지막 실제 관측일 포함 7달력일의 실제 값 산술평균입니다. 결측·미관측일은 제외하며 현재 지수나 공급자 공식 평균이 아닙니다. 상세의 첫 관측값 기준선과 다릅니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
			"수평 점선은 선택 기간 최초 유효 관측값입니다. 목록 등락은 ",
			history.id === "sox" ? "미확인" : history.provider === "Npay" ? "공급자의 전일 대비 등락" : "이전 유효 종가 대비",
			", 상세 기간 등락은 수평 점선 기준입니다. 등락률은 정확한 소수 연산 후 소수 둘째 자리로 반올림합니다."
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "일별 자료만 있어 1일 장중 추이를 제공하지 않습니다. 향후 장중 기준선은 전 정규장 종가이며 현재 점선과 다릅니다. 실시간·자동 갱신 공급이 아닙니다." }),
		/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
			href: history.url,
			target: "_blank",
			rel: "noopener noreferrer",
			referrerPolicy: "no-referrer",
			children: "출처"
		}),
		history.sources && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
			title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "원문 페이지별 수신 기록" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("ul", {
				style: { overflowWrap: "anywhere" },
				children: history.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
						href: source.url,
						target: "_blank",
						rel: "noopener noreferrer",
						referrerPolicy: "no-referrer",
						children: source.url
					}),
					" · 수신 ",
					source.receivedAt,
					" · SHA-256 ",
					source.sha256
				] }, source.url))
			})
		})
	] });
}
function IndexHistoryDetail({ history, label, onClose }) {
	const dialog = (0, import_react$1.useRef)(null), heading = (0, import_react$1.useId)();
	const [period, setPeriod] = (0, import_react$1.useState)("1m");
	const [expanded, setExpanded] = (0, import_react$1.useState)(false);
	const [comparison, setComparison] = (0, import_react$1.useState)(false);
	const chart = (0, import_react$1.useMemo)(() => projectIndexHistory(history, period, 640, 400), [history, period]);
	const linePoints = (0, import_react$1.useMemo)(() => chart?.points.map((p) => ({
		date: p.date,
		value: Number(p.value)
	})) ?? [], [chart]);
	const calendarDates = (0, import_react$1.useMemo)(() => {
		const days = [];
		if (chart) for (let time = Date.parse(chart.start); time <= Date.parse(chart.end); time += 864e5) days.push(new Date(time).toISOString().slice(0, 10));
		return days;
	}, [chart]);
	(0, import_react$1.useEffect)(() => {
		const node = dialog.current;
		if (node && !node.open) {
			node.showModal();
			node.querySelector("header > button")?.focus();
		}
		return () => {
			if (node?.open) node.close();
		};
	}, []);
	const close = () => {
		dialog.current?.close();
		onClose();
	};
	const latest = chart?.points.at(-1);
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("dialog", {
		ref: dialog,
		className: "reference-rate-details web-demo-market-details personal-index-history-detail sp-chart-surface",
		"data-expanded": expanded,
		"aria-labelledby": heading,
		onCancel: (event) => {
			event.preventDefault();
			close();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("header", {
				className: "index-history-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
						className: "index-history-name",
						children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: history.series }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("h2", {
							id: heading,
							children: label
						})]
					}),
					chart && latest && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
						className: "index-history-quote",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("strong", {
								className: "index-history-quote-value",
								"aria-description": `${latest.date} · ${latest.value} pt`,
								children: formatDecimal(latest.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", {
								className: "index-history-period-change",
								"data-direction": chart.direction === "up" ? "gain" : chart.direction === "down" ? "loss" : "flat",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: "기간 등락 " }),
									signed$1(chart.delta),
									" (",
									chart.percent === "0" && chart.delta !== "0" ? `${chart.direction === "down" ? "-" : "+"}0.01% 미만` : `${signed$1(chart.percent ?? "0")}%`,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("small", { children: [
								history.provider ?? "FRED",
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", { children: latest.date }),
								" · 일별"
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(WidgetMetricHelp, {
						label: `${label} 차트 기준`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(IndexHistoryNote, { history }), chart && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", { children: [
							"색 기준 · 기간 최초 유효 관측값 ",
							chart.baseline.date,
							" · ",
							chart.baseline.close,
							" pt. 이 값보다 위는 빨강, 아래는 파랑입니다. 화면의 중앙값·평균선이 아닙니다."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(CloseButton, {
						type: "button",
						autoFocus: true,
						onClick: close,
						label: `${label} 상세 닫기`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
				className: "index-history-chart-tools",
				children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "reference-rate-periods",
					role: "group",
					"aria-label": `${label} 추이 기간`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
						type: "button",
						disabled: true,
						"aria-description": `${observationLabel(history)}만 제공 · 장중 자료 없음`,
						children: "1일"
					}), INDEX_HISTORY_PERIODS.map(([value, text]) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
						type: "button",
						"aria-pressed": period === value,
						disabled: !projectIndexHistory(history, value),
						onClick: () => setPeriod(value),
						children: text
					}, value))]
				}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "index-history-chart-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(IconButton, {
						"data-index-comparison-entry": true,
						"aria-pressed": comparison,
						icon: ArrowLeftRight,
						label: comparison ? "지수 비교 닫기" : "지수 비교",
						tooltip: comparison ? "비교 닫기" : "지수 비교",
						onClick: () => setComparison((value) => !value)
					}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(IconButton, {
						"data-index-expand": true,
						"aria-pressed": expanded,
						icon: expanded ? Minimize2 : Maximize2,
						label: expanded ? "차트 원래 크기" : "차트 크게 보기",
						tooltip: expanded ? "차트 축소" : "차트 확대",
						onClick: () => setExpanded((value) => !value)
					})]
				})]
			}),
			comparison ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(IndexComparisonView, {
				primary: history,
				period,
				expanded
			}) : chart && latest ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "index-history-range",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["최고 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("strong", { children: formatDecimal(chart.maximum) })] }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("span", { children: ["최저 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("strong", { children: formatDecimal(chart.minimum) })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(PublicReferenceLineChart, {
					points: linePoints,
					dates: chart.dates,
					label,
					digits: 2,
					kind: "index",
					allowDrawing: true,
					baselinePrice: Number(chart.baseline.close),
					bridgeMissing: true,
					calendarDates,
					keyboardNavigation: true,
					hoverFormatter: (hover) => {
						const observed = chart.points.find((p) => p.date === hover?.date) ?? latest;
						return observed ? `${observed.date} · ${observed.value} pt` : "";
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "personal-index-history-axis",
					children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", { children: chart.start }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", { children: chart.end })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(MarketNamedPanel, {
					className: "reference-detail-values",
					title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "날짜별 값" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("ul", { children: chart.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
						dateTime: row.date,
						children: row.date
					}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: row.close === null ? "결측" : `${row.close} pt` })] }, row.date)) })
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
				role: "status",
				children: "선택한 기간의 자료가 부족합니다."
			})
		]
	});
}
var import_react$1, import_jsx_runtime$1, signed$1, observationLabel;
function init_IndexHistoryView() {
	return (init_IndexHistoryView = __esmMin((() => {
		init_chart_surface();
		init_PublicReferenceLineChart();
		init_MarketNamedPanel();
		import_react$1 = require_react();
		init_IconButton();
		init_arrow_left_right(), init_maximize_2(), init_minimize_2();
		init_IndexComparisonView();
		init_WidgetMetricHelp();
		init_historyRead();
		init_reference_rate_details();
		init_index_detail_viewport();
		import_jsx_runtime$1 = require_jsx_runtime();
		init_IndexHistoryMiniView();
		signed$1 = (value) => `${value.startsWith("-") || value === "0" ? "" : "+"}${formatDecimal(value)}`;
		observationLabel = (history) => history.provider === "Npay" || history.id === "sox" ? "일별 지수 관측값" : "일별 종가";
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/PersonalIndexSnapshots.tsx
/** Web-only observed daily closes; no transport, timer, account access or fake history. */
function PersonalIndexSnapshots({ interest, onlyInterest = false, snapshot = observations_default, soxSnapshot = sox_observation_default, krSnapshot = kr_observations_default } = {}) {
	const [region, setRegion] = (0, import_react.useState)("all");
	const [detail, setDetail] = (0, import_react.useState)(null), opener = (0, import_react.useRef)(null);
	const historyFor = (id) => readIndexHistory(id, id === "sox" ? soxSnapshot : [
		"kospi",
		"kosdaq",
		"kospi200"
	].includes(id) ? krSnapshot : snapshot);
	const selected = detail ? historyFor(detail) : null;
	const label = (id) => MARKET_INDEX_ITEMS.find((item) => item.id === id)?.label ?? id;
	const close = () => {
		setDetail(null);
		const target = opener.current;
		if (target?.isConnected && !target.disabled) target.focus();
	};
	const openDetail = (id, button) => {
		if (!historyFor(id)) return;
		opener.current = button;
		setDetail(id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "public-market-indices",
		"aria-label": "시장 지수",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "public-reference-heading-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "지수" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketRegionIndexGroups, {
				snapshotPresentation: true,
				snapshotDetail: {
					available: (id) => !!historyFor(id),
					onOpen: openDetail,
					activeId: detail
				},
				region,
				onRegionChange: setRegion,
				interest,
				onlyInterest,
				trendView: (id) => {
					const history = historyFor(id);
					return history ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexHistoryMiniView, {
						history,
						label: label(id),
						onOpen: (button) => openDetail(id, button)
					}) : null;
				},
				quoteMeta: (id) => {
					const kr = readKrIndexSnapshot(krSnapshot, id);
					if (kr) return {
						asOf: kr.date,
						receivedAt: kr.receivedAt,
						sourceUrl: kr.source
					};
					if (id === "sox") {
						const sox = readSoxSnapshot(soxSnapshot);
						return sox ? {
							asOf: sox.date,
							receivedAt: sox.receivedAt,
							sourceUrl: sox.source
						} : null;
					}
					const daily = readPersonalIndexSnapshot(snapshot, id);
					return daily ? {
						asOf: daily.latest.date,
						receivedAt: daily.receivedAt,
						sourceUrl: daily.url
					} : null;
				},
				quoteNote: (id) => {
					const history = historyFor(id);
					if (history) {
						const current = readKrIndexSnapshot(krSnapshot, id), daily = readPersonalIndexSnapshot(snapshot, id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							current && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Npay 현재값 · ",
								current.date,
								" · 장상태 CLOSE · 공급자 기준시각 ",
								current.sourceAt,
								" · 수신 ",
								current.receivedAt,
								". 지연 단위 미확인."
							] }),
							daily && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"목록값 · FRED · ",
									daily.series,
									" · 기준일 ",
									daily.latest.date,
									" · 일별 종가"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"목록값 수신 ",
									daily.receivedAt,
									" · 이력 수신시각과 별개입니다."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "정확한 종가시각·현재 대비 지연 시간은 미확인입니다." })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexHistoryNote, { history })
						] });
					}
					const kr = readKrIndexSnapshot(krSnapshot, id);
					if (kr) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Npay · ",
							kr.date,
							" 지수 관측값"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"공급자 기준시각 ",
							kr.sourceAt,
							" · 수신 ",
							kr.receivedAt
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "장상태 CLOSE · 지연 단위 미확인. 20:15를 거래소 공식 종가 산출시각으로 해석하지 않습니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "실시간·자동 갱신 공급이 아닙니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: kr.source,
							target: "_blank",
							rel: "noopener noreferrer",
							children: "출처"
						})
					] });
					if (id === "sox") {
						const q = readSoxSnapshot(soxSnapshot);
						return q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nasdaq · SOX · 공식 Last 관측값" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"기준일 ",
								q.date,
								" · 확인일 ",
								q.receivedAt.slice(0, 10)
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "정확한 기준시각·장상태·지연·등락은 미확인입니다. 실시간·자동 갱신 공급이 아닙니다." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: q.source,
								target: "_blank",
								rel: "noopener noreferrer",
								children: "출처"
							})
						] }) : null;
					}
					const quote = readPersonalIndexSnapshot(snapshot, id);
					return quote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"FRED · ",
							quote.series,
							" · 일별 종가"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"기준일 ",
							quote.latest.date,
							" · 확인일 ",
							quote.receivedAt.slice(0, 10)
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"이전 종가 ",
							quote.previous.close,
							" · ",
							quote.previous.date
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "배포 시 확인한 관측값입니다. 실시간·자동 갱신 공급이 아닙니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: quote.url,
							target: "_blank",
							rel: "noopener noreferrer",
							referrerPolicy: "no-referrer",
							children: "출처"
						})
					] }) : null;
				},
				quoteView: (id) => {
					const kr = readKrIndexSnapshot(krSnapshot, id);
					if (kr) {
						const direction = /^-?0(?:\.0+)?$/.test(kr.change) ? "flat" : kr.change.startsWith("-") ? "down" : "up";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							"data-direction": direction === "up" ? "gain" : direction === "down" ? "loss" : direction,
							"aria-description": `Npay · 원문 ${kr.value} · ${kr.sourceAt}`,
							children: formatDecimal(compact(kr.value))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "web-demo-index-change",
							"data-direction": direction === "up" ? "gain" : direction === "down" ? "loss" : direction,
							"aria-description": "공급자 등락 원문",
							children: [
								signed(kr.change),
								" (",
								signed(kr.percent),
								"%)"
							]
						})] });
					}
					if (id === "sox") {
						const q = readSoxSnapshot(soxSnapshot);
						return q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							"data-direction": "unknown",
							"aria-description": `Nasdaq · SOX · ${q.date} Last 관측값`,
							children: formatDecimal(q.value)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "web-demo-index-change",
							"data-direction": "unknown",
							children: "등락 미확인"
						})] }) : null;
					}
					const quote = readPersonalIndexSnapshot(snapshot, id);
					if (!quote) return null;
					const { delta, percent, direction } = indexSnapshotComparison(quote);
					const pct = percent === null ? "등락률 미확인" : percent === "0" && delta !== "0" ? `0.01% 미만 ${direction === "down" ? "하락" : "상승"}` : `${signed(percent)}%`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						"data-direction": direction === "up" ? "gain" : direction === "down" ? "loss" : direction,
						"aria-description": `FRED · ${quote.series} · ${quote.latest.date} 일별 종가 · 원문 ${quote.latest.close}`,
						children: formatDecimal(compact(quote.latest.close))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "web-demo-index-change",
						"data-direction": direction === "up" ? "gain" : direction === "down" ? "loss" : direction,
						"aria-description": `${quote.previous.date} 종가 대비`,
						children: [
							signed(delta),
							" (",
							pct,
							")"
						]
					})] });
				}
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexHistoryDetail, {
				history: selected,
				label: label(selected.id),
				onClose: close
			}, selected.id)
		]
	});
}
var import_react, import_jsx_runtime, compact, signed;
function init_PersonalIndexSnapshots() {
	return (init_PersonalIndexSnapshots = __esmMin((() => {
		import_react = require_react();
		init_historyRead();
		init_IndexHistoryView();
		init_observations();
		init_sox_observation();
		init_kr_observations();
		init_krRead();
		init_soxRead();
		init_read();
		init_WebDemoMarketPanels();
		import_jsx_runtime = require_jsx_runtime();
		compact = (value) => {
			const [whole, raw = ""] = value.split("."), tail = raw.replace(/0+$/, "");
			return tail ? whole + "." + tail : whole;
		};
		signed = (value) => {
			const raw = compact(value);
			return !/^-?0(?:\.0+)?$/.test(raw) && !raw.startsWith("-") ? "+" + formatDecimal(raw) : formatDecimal(raw);
		};
	})))();
}
//#endregion
init_PersonalIndexSnapshots();
export { PersonalIndexSnapshots };
