import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-BhGQCNfS.js";
import { n as loadCnnArchive, t as init_read } from "./read-DdnoFoFA.js";
import { n as loadMetricHistory, t as init_metricHistoryRead } from "./metricHistoryRead-Cln2nHgq.js";
import { a as MarketDataHelp, o as init_MarketDataHelp } from "./IconButton-UA276gwO.js";
import { i as SentimentDial, o as init_SentimentDial } from "./smoothChartPath-Box1ybMD.js";
import { a as init_GaugeHistoryAverages, i as GaugeHistoryAverages, n as init_MetricHistoryDetail, r as GaugeArchiveBasis, t as MetricHistoryDetail } from "./MetricHistoryDetail-CQ2MgyRt.js";
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/cnn-archive-snapshot/CnnArchiveGauge.css
function init_CnnArchiveGauge() {
	return (init_CnnArchiveGauge = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/cnn-archive-snapshot/CnnArchiveGauge.css?v=334d50e20f23cedbe396488af3e9b25d7ca7d14a3ef317884727dd9075e428e1";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/cnn-archive-snapshot/CnnArchiveGauge.tsx
/** Static public archive, not a direct CNN or automatic-refresh feed. */
function CnnArchiveGauge() {
	const quote = loadCnnArchive(), history = quote ? loadMetricHistory("cnn") : null;
	const [historyOpen, setHistoryOpen] = (0, import_react.useState)(false), historyOpener = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-market-gauge",
		"data-source": "cnn-public-archive-snapshot",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentimentDial, {
				showState: false,
				value: quote?.displayScore ?? null,
				sourceClassification: quote?.ratingRaw,
				label: quote ? `CNN 공포·탐욕 · 공개보관본 · ${quote.displayRating} · ${quote.sourceDate}` : "CNN 공포·탐욕 · 미확인"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "public-reference-heading-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: history ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "market-gauge-history-name",
					"aria-haspopup": "dialog",
					"aria-label": "CNN 공포·탐욕 상세 추이 열기",
					onClick: (event) => {
						historyOpener.current = event.currentTarget;
						setHistoryOpen(true);
					},
					children: "CNN 공포·탐욕"
				}) : "CNN 공포·탐욕" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(MarketDataHelp, {
					floating: true,
					compact: true,
					expandedMaxWidthPx: 280,
					receiptPlacement: "expanded",
					label: "CNN 공포·탐욕",
					brief: "미국 주식시장 투자심리 지표입니다.",
					asOf: quote?.sourceAt,
					receivedAt: quote?.receivedAt,
					sourceUrl: "https://www.cnn.com/markets/fear-and-greed",
					sourceLabel: "CNN 원문",
					basisLabel: "표시 점수 기준",
					lead: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["보관값: ", quote?.displayRating ?? "미확인"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "공개보관본 · 직접 수신·자동 갱신 아님" })] }),
					description: "현재 심리 상태, 지표의 의미와 보관 이력 평균을 설명합니다.",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "주가·거래량 등 7개 지표를 종합합니다. 낮을수록 공포, 높을수록 탐욕입니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "공개보관본이며 CNN 직접 수신·자동 갱신이 아닙니다. 종가 산출 여부와 지연 시간은 미확인입니다." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "색띠는 공식 등급이 아닌 예시 구간입니다(중립 45–55, 55 포함). 원천 등급과 다르면 색 판정을 하지 않습니다." }),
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
				label: "CNN",
				history,
				showBasis: false
			}),
			historyOpen && history && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricHistoryDetail, {
				label: "CNN 공포·탐욕",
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
function init_CnnArchiveGauge$1() {
	return (init_CnnArchiveGauge$1 = __esmMin((() => {
		import_react = require_react();
		init_SentimentDial();
		init_MarketDataHelp();
		init_MetricHistoryDetail();
		init_metricHistoryRead();
		init_GaugeHistoryAverages();
		init_read();
		init_CnnArchiveGauge();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
init_CnnArchiveGauge$1();
export { CnnArchiveGauge };
