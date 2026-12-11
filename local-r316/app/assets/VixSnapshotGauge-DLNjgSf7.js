import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-BhGQCNfS.js";
import { a as observation_default, i as init_observation, n as init_read, r as readVixSnapshot, t as VIX_DAILY_SOURCE } from "./read-BSqd1Fvl.js";
import { n as loadMetricHistory, t as init_metricHistoryRead } from "./metricHistoryRead-Cln2nHgq.js";
import { a as MarketDataHelp, o as init_MarketDataHelp } from "./IconButton-UA276gwO.js";
import { a as VolatilityDial, o as init_SentimentDial } from "./smoothChartPath-Box1ybMD.js";
import { a as init_GaugeHistoryAverages, i as GaugeHistoryAverages, n as init_MetricHistoryDetail, r as GaugeArchiveBasis, t as MetricHistoryDetail } from "./MetricHistoryDetail-CQ2MgyRt.js";
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/vix-public-snapshot/VixSnapshotGauge.tsx
/** Web-only bundled daily observation: no fetch, credential, timer or native path. */
function VixSnapshotGauge({ snapshot = observation_default } = {}) {
	const quote = readVixSnapshot(snapshot), history = quote ? loadMetricHistory("vix") : null;
	const [historyOpen, setHistoryOpen] = (0, import_react.useState)(false), historyOpener = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-market-gauge",
		"data-source": "cboe-daily-snapshot",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolatilityDial, {
				showState: false,
				value: quote ? Number(quote.latest.close) : null,
				label: quote ? `VIX · Cboe · ${quote.latest.date} 일별 종가` : "VIX · 미확인"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: history ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "market-gauge-history-name",
					"aria-haspopup": "dialog",
					"aria-label": "VIX 상세 추이 열기",
					onClick: (event) => {
						historyOpener.current = event.currentTarget;
						setHistoryOpen(true);
					},
					children: "VIX"
				}) : "VIX" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketDataHelp, {
					floating: true,
					compact: true,
					triggerText: "설명",
					activation: "explicit",
					expandedMaxWidthPx: 280,
					receiptPlacement: "expanded",
					label: "VIX",
					brief: "S&P 500의 30일 예상 변동성입니다.",
					asOf: quote?.latest.date,
					receivedAt: quote?.receivedAt,
					sourceUrl: "https://www.cboe.com/tradable_products/vix/vix_historical_data/",
					sourceLabel: "Cboe 원문",
					basisLabel: "표시값 기준일",
					basisNote: quote ? "정확한 시각 미제공" : void 0,
					lead: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "높을수록 변동성 큼 · 심리등급 아님" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: quote ? "일별 종가 보관값 · 실시간 아님" : "현재값 미확인" })] }),
					description: "제작기관, 변동성 산출 기준과 종가·보관 시점을 설명합니다.",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "S&P 500 옵션 가격으로 산출한 연율화 변동성입니다. 심리점수로 환산하지 않습니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "일별 종가 보관값이며 자동 갱신·실시간 공급이 아닙니다. 정확한 종가 시각과 지연은 미확인입니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "척도 80을 넘으면 원값을 유지하고 바늘만 끝에 둡니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: VIX_DAILY_SOURCE,
							target: "_blank",
							rel: "noopener noreferrer",
							referrerPolicy: "no-referrer",
							children: "Cboe 원문"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaugeArchiveBasis, { history }),
						history && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (event) => {
								historyOpener.current = event.currentTarget;
								setHistoryOpen(true);
							},
							children: "읽기 전용 상세 추이"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaugeHistoryAverages, {
				label: "VIX",
				history,
				showBasis: false
			}),
			historyOpen && history && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricHistoryDetail, {
				label: "VIX",
				history,
				onClose: () => {
					setHistoryOpen(false);
					if (historyOpener.current?.isConnected && !historyOpener.current.disabled) historyOpener.current.focus({ preventScroll: true });
				}
			})
		]
	});
}
var import_react, import_jsx_runtime;
function init_VixSnapshotGauge() {
	return (init_VixSnapshotGauge = __esmMin((() => {
		import_react = require_react();
		init_observation();
		init_read();
		init_SentimentDial();
		init_MarketDataHelp();
		init_MetricHistoryDetail();
		init_GaugeHistoryAverages();
		init_metricHistoryRead();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
init_VixSnapshotGauge();
export { VixSnapshotGauge };
