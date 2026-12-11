import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-BhGQCNfS.js";
import { n as init_WidgetMetricHelp } from "./WidgetMetricHelp-CDbgvDcv.js";
import { l as init_surfaces, n as DetailModal } from "./surfaces-De8rAkyV.js";
import { n as init_MarketNamedPanel, t as MarketNamedPanel } from "./MarketNamedPanel-D0HOmQk_.js";
import { r as metricRows, t as init_metricHistoryRead } from "./metricHistoryRead-Cln2nHgq.js";
import { r as init_IconButton, t as CloseButton } from "./IconButton-UA276gwO.js";
import { c as init_useSvgReferenceLines, l as useSvgReferenceLines, n as smoothChartPath, s as init_reference_rate_details, t as init_smoothChartPath } from "./smoothChartPath-Box1ybMD.js";
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/gauge-history-averages.css
function init_gauge_history_averages() {
	return (init_gauge_history_averages = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/gauge-history-averages.css?v=31caeaca59b2841f523f5256cfb235f02ae34f94150593a98710705263781927";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/GaugeHistoryAverages.tsx
/** Display existing validated archive means only; never merge a current quote into history. */
function GaugeHistoryAverages({ label, history, showBasis = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("dl", {
		className: "market-gauge-averages",
		"aria-label": `${label} 보관 이력 평균`,
		children: ["3m", "1w"].map((period) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
			"data-average-period": period,
			children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("dt", { children: period === "3m" ? "3개월 평균" : "1주 평균" }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("dd", { children: history ? `${history.windows[period].mean} ${history.unit}` : "자료 부족" })]
		}, period))
	}), showBasis && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(GaugeArchiveBasis, { history })] });
}
/** Keep the archive date and limitation beside the existing related explanation. */
function GaugeArchiveBasis({ history }) {
	const basis = history?.observations.at(-1)?.date;
	return basis ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("p", {
		className: "market-gauge-archive-basis",
		"data-average-basis": "archive",
		children: [
			"보관 평균 기준 ",
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
				dateTime: basis,
				children: basis
			}),
			" · 표시 점수 기준과 다를 수 있음"
		]
	}) : null;
}
var import_jsx_runtime$1;
function init_GaugeHistoryAverages() {
	return (init_GaugeHistoryAverages = __esmMin((() => {
		init_gauge_history_averages();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/metric-history.css
function init_metric_history() {
	return (init_metric_history = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/metric-history.css?v=2253c065cb26af74fd4509a97cf8b4deb367e98a06c36fedcca081fc0384352f";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/MetricHistoryDetail.tsx
function MetricHistoryDetail({ label, history, onClose }) {
	const dialog = (0, import_react.useRef)(null), id = (0, import_react.useId)(), tooltip = (0, import_react.useId)();
	const [period, setPeriod] = (0, import_react.useState)("3m"), [selected, setSelected] = (0, import_react.useState)(null);
	const drawing = useSvgReferenceLines(history, period, 640, 400);
	const rows = metricRows(history, period), window = history.windows[period];
	const first = Date.parse(rows[0].date), last = Date.parse(rows.at(-1).date), values = rows.map((r) => Number(r.value));
	const low = Math.min(...values), range = Math.max(...values) - low || 1;
	const points = rows.map((row) => ({
		...row,
		x: 24 + (Date.parse(row.date) - first) / (last - first || 1) * 592,
		y: 376 - (Number(row.value) - low) / range * 352
	}));
	const active = points.find((p) => p.date === selected) ?? points.at(-1);
	const groups = [];
	for (const point of points) {
		const group = groups.at(-1);
		if (!group || Date.parse(point.date) - Date.parse(group.at(-1).date) > 864e5) groups.push([point]);
		else group.push(point);
	}
	(0, import_react.useEffect)(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DetailModal, {
		ref: dialog,
		className: "reference-rate-details metric-history-detail",
		"aria-labelledby": id,
		onCancel: (event) => {
			event.preventDefault();
			close();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				id,
				children: [label, " 상세 추이"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, {
				autoFocus: true,
				label: `${label} 상세 닫기`,
				onClick: close
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				history.source,
				" · ",
				history.observationKind,
				" · 단위 ",
				history.unit
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"기준 ",
				window.end,
				" · 수신 ",
				history.receivedAt,
				" · 보관 자료 / 자동 갱신 아님"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reference-rate-periods",
				role: "group",
				"aria-label": "이력 기간",
				children: ["1w", "3m"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": period === p,
					onClick: () => {
						setPeriod(p);
						setSelected(null);
					},
					children: p === "1w" ? "1주" : "3개월"
				}, p))
			}),
			drawing.toolbar,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"평균 ",
				window.mean,
				" ",
				history.unit,
				" · 기간 변동 ",
				window.change,
				" ",
				history.changeUnit,
				" · 실제 관측 ",
				window.count,
				"개"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("output", {
				id: tooltip,
				"aria-live": "polite",
				children: [
					active.date,
					" · ",
					active.value,
					" ",
					history.unit
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "metric-history-plot",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					className: "reference-rate-detail-chart",
					viewBox: "0 0 640 400",
					tabIndex: 0,
					role: "img",
					"aria-label": `${label} 일별 관측값 · 좌우 화살표로 탐색`,
					"aria-describedby": tooltip,
					onKeyDown: (event) => {
						if (![
							"ArrowLeft",
							"ArrowRight",
							"Home",
							"End"
						].includes(event.key)) return;
						event.preventDefault();
						const at = points.indexOf(active), next = event.key === "Home" ? 0 : event.key === "End" ? points.length - 1 : Math.max(0, Math.min(points.length - 1, at + (event.key === "ArrowLeft" ? -1 : 1)));
						setSelected(points[next].date);
					},
					onPointerMove: (event) => {
						const svg = event.currentTarget, ctm = svg.getScreenCTM();
						if (!ctm) return;
						const p = svg.createSVGPoint();
						p.x = event.clientX;
						p.y = event.clientY;
						const x = p.matrixTransform(ctm.inverse()).x;
						setSelected(points.reduce((a, b) => Math.abs(a.x - x) < Math.abs(b.x - x) ? a : b).date);
					},
					children: [
						groups.map((group, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "metric-history-curve",
							d: smoothChartPath(group)
						}, i)),
						groups.slice(1).map((group, i) => {
							const prior = groups[i].at(-1);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "metric-history-gap",
								d: smoothChartPath([prior, group[0]]),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: "미제공일 · 관측점 사이 연결, 값 생성 없음" })
							}, i);
						}),
						points.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: p.x,
							cy: p.y,
							r: active.date === p.date ? 4 : 2,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: `${p.date} · ${p.value} ${history.unit}` })
						}, p.date)),
						drawing.overlay
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "metric-history-axis",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: rows[0].date }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: rows.at(-1).date })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"가로축은 실제 관측 날짜, 세로축은 기간 최저 ",
				window.minimum,
				"–최고 ",
				window.maximum,
				" ",
				history.unit,
				"입니다. 0부터 시작하지 않습니다. 점선은 관측이 없는 날이며 휴장 여부는 미확인입니다. 곡선은 관측점 연결이며 장중값을 생성하지 않습니다."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketNamedPanel, {
				className: "reference-detail-values",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "날짜별 원문값" }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: row.date }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					row.value,
					" ",
					history.unit
				] })] }, row.date)) })
			})
		]
	});
}
var import_react, import_jsx_runtime;
function init_MetricHistoryDetail() {
	return (init_MetricHistoryDetail = __esmMin((() => {
		init_surfaces();
		init_MarketNamedPanel();
		init_useSvgReferenceLines();
		import_react = require_react();
		init_IconButton();
		init_WidgetMetricHelp();
		init_smoothChartPath();
		init_metricHistoryRead();
		init_reference_rate_details();
		init_metric_history();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { init_GaugeHistoryAverages as a, GaugeHistoryAverages as i, init_MetricHistoryDetail as n, GaugeArchiveBasis as r, MetricHistoryDetail as t };
