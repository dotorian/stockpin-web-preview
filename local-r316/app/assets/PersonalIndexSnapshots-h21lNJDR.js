import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
import { a as init_WebDemoMarketPanels, n as MARKET_INDEX_ITEMS, r as MarketRegionIndexGroups, t as IndexMiniTrend } from "./WebDemoMarketPanels-D54FM7Gn.js";
import { l as init_surfaces, r as FramedModal } from "./surfaces-Cwt3haRL.js";
import { a as init_webDemoMarketData, n as DEMO_INDEX_SERIES, r as WEB_MARKET_DEMO_LABEL, t as init_web_demo_market } from "./web-demo-market-ixEaZnuA.js";
//#region src/features/market/public-reference/personal-index-snapshots/PersonalIndexSnapshots.tsx
function series(id) {
	return DEMO_INDEX_SERIES.find((row) => row.id === id);
}
function compared(id) {
	const values = series(id).values, value = values.at(-1), previous = values.at(-2), delta = value - previous;
	return {
		value,
		delta,
		percent: delta / previous * 100,
		direction: delta > 0 ? "up" : delta < 0 ? "down" : "flat"
	};
}
function path(values) {
	const min = Math.min(...values), span = Math.max(...values) - min || 1;
	return values.map((value, i) => `${(i / (values.length - 1) * 96).toFixed(2)},${(29 - (value - min) / span * 26).toFixed(2)}`).join(" ");
}
/** Demo-only view: fixed fictional values, no provider, authentication, fetch or storage. */
function PersonalIndexSnapshots({ interest, onlyInterest = false } = {}) {
	const [region, setRegion] = (0, import_react.useState)("all"), [active, setActive] = (0, import_react.useState)(null), [period, setPeriod] = (0, import_react.useState)("month");
	const dialog = (0, import_react.useRef)(null), opener = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (active) {
			if (dialog.current && !dialog.current.open) dialog.current.showModal();
		} else if (dialog.current?.open) {
			dialog.current.close();
			opener.current?.focus();
		}
	}, [active]);
	const selected = active ? MARKET_INDEX_ITEMS.find((item) => item.id === active) : null, values = active ? series(active).values.slice(-periods.find((p) => p[0] === period)[2]) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "public-market-indices",
		"aria-label": "시장 지수",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "public-reference-heading-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "지수" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "market-demo-note",
				children: WEB_MARKET_DEMO_LABEL
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketRegionIndexGroups, {
				region,
				onRegionChange: setRegion,
				interest,
				onlyInterest,
				snapshotPresentation: true,
				quoteView: (id) => {
					const q = compared(id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						"data-direction": q.direction,
						"aria-description": "시연용 가상 지수값",
						children: number(q.value)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "web-demo-index-change",
						"data-direction": q.direction,
						children: [
							q.delta > 0 ? "+" : "",
							number(q.delta),
							" (",
							q.percent > 0 ? "+" : "",
							q.percent.toFixed(2),
							"%)"
						]
					})] });
				},
				quoteNote: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "제품 기능을 설명하기 위한 가상 지수값과 예시 추이입니다. 실제 관측값·시세·투자 성과가 아닙니다." }),
				quoteMeta: () => ({
					sourceUrl: "https://local.stockpin.xyz/",
					asOf: null,
					receivedAt: null
				}),
				trendView: (id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "web-demo-index-trend",
					"data-direction": compared(id).direction,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexMiniTrend, {
						label: MARKET_INDEX_ITEMS.find((item) => item.id === id)?.label ?? "지수",
						title: "시연용 예시 추이 · 실제 시세 아님",
						segments: [path(series(id).values.slice(-30))]
					})
				}),
				snapshotDetail: {
					available: () => true,
					activeId: active,
					onOpen: (id, button) => {
						opener.current = button;
						setPeriod("month");
						setActive(id);
					}
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FramedModal, {
				surfaceRole: "detail",
				ref: dialog,
				className: "credential-modal web-demo-index-dialog",
				"aria-labelledby": "web-demo-index-detail-title",
				onCancel: (event) => {
					event.preventDefault();
					setActive(null);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "web-demo-index-detail-title",
						children: [selected?.label, " 예시 추이"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "icon-button",
						"aria-label": "지수 상세 닫기",
						onClick: () => setActive(null),
						children: "×"
					})]
				}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "market-demo-note",
						children: "예시 자료 · 실제 시세 아님"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "web-demo-index-periods",
						role: "group",
						"aria-label": "예시 추이 기간",
						children: periods.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": period === id,
							onClick: () => setPeriod(id),
							children: label
						}, id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "web-demo-index-detail-chart",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndexMiniTrend, {
							label: selected.label,
							title: "시연용 가상 지수 추이",
							segments: [path(values)]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "web-demo-index-example-range",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["예시 구간 시작 ", number(values[0])] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["예시 구간 끝 ", number(values.at(-1))] })]
					})
				] })]
			})
		]
	});
}
var import_react, import_jsx_runtime, periods, number;
function init_PersonalIndexSnapshots() {
	return (init_PersonalIndexSnapshots = __esmMin((() => {
		init_surfaces();
		import_react = require_react();
		init_WebDemoMarketPanels();
		init_webDemoMarketData();
		init_web_demo_market();
		import_jsx_runtime = require_jsx_runtime();
		periods = [
			[
				"week",
				"1주",
				7
			],
			[
				"month",
				"1개월",
				30
			],
			[
				"quarter",
				"3개월",
				60
			],
			[
				"year",
				"1년",
				96
			]
		];
		number = (value) => value.toLocaleString("ko-KR", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		});
	})))();
}
//#endregion
init_PersonalIndexSnapshots();
export { PersonalIndexSnapshots };
