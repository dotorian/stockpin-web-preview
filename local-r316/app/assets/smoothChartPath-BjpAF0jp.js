import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { t as init_reference_line_chart } from "./reference-line-chart-g90s46Ti.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/referenceChartAnnotations.ts
/** Request focus only for a control removed or disabled by the next annotation state. */
function referenceDrawingNeedsFocusReturn(control, next) {
	return !next.armed && (control === "height" || (control === "undo" || control === "clear") && (next.count === 0 || next.error !== null));
}
/** User annotations only. No source point edits, financial commands or persistence. */
function createReferenceAnnotations(port, onChange) {
	let armed = false, disposed = false, error = null;
	const lines = [];
	const snapshot = () => ({
		armed,
		count: lines.length,
		error
	});
	const emit = () => {
		if (!disposed) try {
			onChange(snapshot());
		} catch {}
	};
	const fail = () => {
		armed = false;
		error = "기준선 표시를 확인하지 못했습니다. 상세를 닫고 다시 여세요.";
		emit();
		return false;
	};
	return {
		snapshot,
		setArmed(value) {
			if (disposed || error || value && lines.length >= 20) return false;
			armed = value;
			emit();
			return true;
		},
		addAt(y) {
			if (disposed || error || !armed || lines.length >= 20 || !Number.isFinite(y) || y < 0) return false;
			try {
				const price = port.priceAt(y);
				if (price === null || !Number.isFinite(price)) return false;
				const line = port.create(price);
				lines.push(line);
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		undo() {
			if (disposed || error || !lines.length) return false;
			try {
				port.remove(lines[lines.length - 1]);
				lines.pop();
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		clear() {
			if (disposed || error) return false;
			try {
				while (lines.length) {
					port.remove(lines[lines.length - 1]);
					lines.pop();
				}
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		dispose() {
			disposed = true;
			armed = false;
			lines.length = 0;
		}
	};
}
function init_referenceChartAnnotations() {
	return (init_referenceChartAnnotations = __esmMin((() => {})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/useSvgReferenceLines.tsx
/** Screen reference positions only; never projected prices or source observations. */
function reduceSvgReference(state, action, height) {
	switch (action.type) {
		case "arm": return {
			...state,
			armed: state.lines.length < 20 && !state.armed
		};
		case "cancel": return {
			...state,
			armed: false
		};
		case "undo": return {
			...state,
			armed: false,
			lines: state.lines.slice(0, -1)
		};
		case "clear": return initialSvgReferenceState(height);
		case "move": return state.armed ? {
			...state,
			cursor: Math.max(0, Math.min(height, state.cursor + action.delta * 4))
		} : state;
		case "add": return state.armed && state.lines.length < 20 && Number.isFinite(action.y) && action.y >= 0 && action.y <= height ? {
			...state,
			armed: false,
			lines: [...state.lines, action.y]
		} : state;
	}
}
/** Overlay keeps the existing SVG/curves/hover/keyboard reading contract intact. */
function useSvgReferenceLines(source, period, width, height) {
	const [record, setRecord] = (0, import_react.useState)(() => ({
		source,
		period,
		state: initialSvgReferenceState(height)
	}));
	const current = record.source === source && record.period === period ? record.state : initialSvgReferenceState(height);
	const receiver = (0, import_react.useRef)(null), trigger = (0, import_react.useRef)(null), undo = (0, import_react.useRef)(null), clear = (0, import_react.useRef)(null), pendingFocus = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		pendingFocus.current = false;
		setRecord({
			source,
			period,
			state: initialSvgReferenceState(height)
		});
	}, [
		source,
		period,
		height
	]);
	(0, import_react.useEffect)(() => {
		if (current.armed) receiver.current?.focus({ preventScroll: true });
	}, [current.armed]);
	(0, import_react.useEffect)(() => {
		if (!pendingFocus.current) return;
		pendingFocus.current = false;
		const target = current.lines.length >= 20 ? undo.current : trigger.current;
		if (target?.isConnected && !target.disabled) target.focus({ preventScroll: true });
	}, [current]);
	const dispatch = (action) => {
		const next = reduceSvgReference(current, action, height), active = typeof document === "undefined" ? null : document.activeElement, control = active && active === receiver.current ? "height" : active && active === undo.current ? "undo" : active && active === clear.current ? "clear" : null;
		if (action.type === "add" && next !== current || action.type === "cancel" && current.armed || referenceDrawingNeedsFocusReturn(control, {
			armed: next.armed,
			count: next.lines.length,
			error: null
		})) pendingFocus.current = true;
		setRecord((previous) => ({
			source,
			period,
			state: reduceSvgReference(previous.source === source && previous.period === period ? previous.state : initialSvgReferenceState(height), action, height)
		}));
	};
	const add = (y) => {
		dispatch({
			type: "add",
			y
		});
	};
	const click = (event) => {
		const svg = event.currentTarget.ownerSVGElement, ctm = svg?.getScreenCTM();
		if (!svg || !ctm) return;
		const p = svg.createSVGPoint();
		p.x = event.clientX;
		p.y = event.clientY;
		event.preventDefault();
		event.stopPropagation();
		add(p.matrixTransform(ctm.inverse()).y);
	};
	return {
		toolbar: /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
			className: "reference-chart-drawing",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					role: "group",
					"aria-label": "임시 수평 기준선",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
							type: "button",
							ref: trigger,
							"aria-pressed": current.armed,
							disabled: !current.armed && current.lines.length >= 20,
							onClick: () => dispatch({ type: "arm" }),
							children: "수평선 그리기"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
							type: "button",
							ref: undo,
							disabled: !current.lines.length,
							onClick: () => dispatch({ type: "undo" }),
							children: "마지막 선 취소"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
							type: "button",
							ref: clear,
							disabled: !current.lines.length,
							onClick: () => dispatch({ type: "clear" }),
							children: "선 모두 지우기"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
					role: "status",
					children: current.armed ? "차트를 눌러 선을 추가하세요. 키보드 ↑↓로 높이 선택, Enter로 추가, Escape로 취소합니다." : `내 기준선 ${current.lines.length}/20개`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "화면 위치를 표시하는 내 기준선이며 시세·평균값이 아닙니다. 저장되지 않습니다. 기간·자료 변경이나 상세 닫기 시 사라집니다." })
			]
		}),
		overlay: /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("g", {
			"data-user-reference-overlay": true,
			children: [current.lines.map((y, index) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("line", {
				"data-user-reference-line": true,
				x1: "24",
				x2: width - 24,
				y1: y,
				y2: y,
				stroke: "var(--muted,#a7a7a7)",
				strokeWidth: "1",
				strokeDasharray: "5 4",
				pointerEvents: "none",
				children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("title", { children: "내 수평 기준선 · 화면 위치 표시 · 관측값 아님" })
			}, index)), current.armed && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("line", {
				x1: "24",
				x2: width - 24,
				y1: current.cursor,
				y2: current.cursor,
				stroke: "var(--muted,#a7a7a7)",
				opacity: ".4",
				pointerEvents: "none"
			}), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("rect", {
				ref: receiver,
				x: "24",
				y: "0",
				width: width - 48,
				height,
				fill: "transparent",
				tabIndex: 0,
				role: "button",
				"aria-label": "기준선 위치 선택 · 위아래 화살표, Enter 추가, Escape 취소",
				onClick: click,
				onKeyDown: (event) => {
					if (event.defaultPrevented || event.nativeEvent.isComposing) return;
					if (event.key === "ArrowUp" || event.key === "ArrowDown") {
						event.preventDefault();
						event.stopPropagation();
						dispatch({
							type: "move",
							delta: event.key === "ArrowUp" ? -1 : 1
						});
					} else if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						event.stopPropagation();
						add(current.cursor);
					} else if (event.key === "Escape") {
						event.preventDefault();
						event.stopPropagation();
						dispatch({ type: "cancel" });
					}
				}
			})] })]
		})
	};
}
var import_react, import_jsx_runtime$1, initialSvgReferenceState;
function init_useSvgReferenceLines() {
	return (init_useSvgReferenceLines = __esmMin((() => {
		import_react = require_react();
		init_reference_line_chart();
		import_jsx_runtime$1 = require_jsx_runtime();
		initialSvgReferenceState = (height) => ({
			lines: [],
			armed: false,
			cursor: height / 2
		});
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/reference-rate-details.css
function init_reference_rate_details() {
	return (init_reference_rate_details = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/reference-rate-details.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/sentiment-dial.css
function init_sentiment_dial() {
	return (init_sentiment_dial = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/sentiment-dial.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/SentimentDial.tsx
function Dial({ value, label, volatility = false, syntheticClassification = false, sourceClassification, stateHelp, showState = true }) {
	const known = value !== null && Number.isFinite(value) && value >= 0 && (volatility || value <= 100);
	const maximum = volatility ? 80 : 100;
	const overflow = known && value > maximum;
	const bands = volatility ? volatilityBands : sentimentBands;
	const band = known ? bands.findIndex((item) => item.inclusive ? Math.min(value, maximum) <= item.end : Math.min(value, maximum) < item.end) : -1;
	const active = band >= 0 ? bands[band] : null;
	const sourceIndex = sourceClassification ? sourceBand(sourceClassification) : -1;
	const matched = !sourceClassification || sourceIndex === band;
	const state = !known ? "미확인" : volatility ? overflow ? "척도 초과" : "변동성" : sourceIndex >= 0 ? [
		"극도의 공포",
		"공포",
		"중립",
		"탐욕",
		"극도의 탐욕"
	][sourceIndex] : syntheticClassification ? active.label : "";
	const stateColor = matched ? active?.color : void 0;
	const description = !known ? "미확인" : volatility ? `${value} · 표시 척도 0–80${overflow ? " · 척도 초과" : ""}` : `${value} / 100 · 0 공포, 100 탐욕${syntheticClassification ? ` · ${state} · 예시 구간, 공식 분류 아님` : ""}`;
	const [x, y] = point(known ? Math.min(value, maximum) / maximum * 100 : 0, 54);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `sentiment-dial-control${volatility ? " volatility-dial" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				className: "sentiment-dial",
				viewBox: "0 -26 180 112",
				tabIndex: 0,
				role: volatility || !known ? "img" : "meter",
				"aria-label": volatility || !known ? `${label}: ${description}` : label,
				"aria-valuemin": !volatility && known ? 0 : void 0,
				"aria-valuemax": !volatility && known ? 100 : void 0,
				"aria-valuenow": !volatility && known ? value : void 0,
				"aria-valuetext": !volatility && known ? description : void 0,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					"aria-hidden": "true",
					children: [
						bands.map(({ start, end, color }, index) => {
							const [sx, sy] = point(start / maximum * 100, 64), [ex, ey] = point(end / maximum * 100, 64);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: `sentiment-dial__arc sentiment-dial__arc--${index}`,
								stroke: color,
								style: { stroke: color },
								"data-start": start,
								"data-end": end,
								d: `M ${sx} ${sy} A 64 64 0 0 1 ${ex} ${ey}`
							}, start);
						}),
						ticks.map((tick) => {
							const [x1, y1] = point(tick, 59), [x2, y2] = point(tick, 69), [tx, ty] = point(tick, 80);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								className: "sentiment-dial__tick",
								x1,
								y1,
								x2,
								y2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								className: "sentiment-dial__scale",
								x: tx,
								y: ty + 3,
								children: tick / 100 * maximum
							})] }, tick);
						}),
						known && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							className: "sentiment-dial__needle",
							stroke: matched ? active?.color : void 0,
							style: { stroke: matched ? active?.color : "var(--bright, #e5e7eb)" },
							x1: 90,
							y1: 74,
							x2: x,
							y2: y
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sentiment-dial__value",
				"aria-hidden": "true",
				children: known ? value : "—"
			}),
			showState && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sentiment-dial-state-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sentiment-dial-state",
					"data-band": !known ? "unknown" : volatility ? "volatility" : matched ? band : "unconfirmed",
					style: { color: stateColor },
					children: state
				}), stateHelp]
			})
		]
	});
}
/** Display-only 0–100 sentiment score. Not a VIX normalizer. */
function SentimentDial(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dial, { ...props });
}
/** Raw volatility index on a display scale, not a bounded sentiment meter. */
function VolatilityDial(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dial, {
		...props,
		volatility: true
	});
}
var import_jsx_runtime, ticks, sentimentBands, volatilityBands, point, sourceBand;
function init_SentimentDial() {
	return (init_SentimentDial = __esmMin((() => {
		init_sentiment_dial();
		import_jsx_runtime = require_jsx_runtime();
		ticks = [
			0,
			25,
			50,
			75,
			100
		];
		sentimentBands = [
			{
				start: 0,
				end: 25,
				label: "극도 공포",
				color: "#5276d2"
			},
			{
				start: 25,
				end: 45,
				label: "공포",
				color: "#8299dc"
			},
			{
				start: 45,
				end: 55,
				label: "중립",
				color: "#c7ad75",
				inclusive: true
			},
			{
				start: 55,
				end: 75,
				label: "탐욕",
				color: "#df8a55"
			},
			{
				start: 75,
				end: 100,
				label: "극도 탐욕",
				color: "#dd5c61",
				inclusive: true
			}
		];
		volatilityBands = [
			"#8c9ca7",
			"#a6a49a",
			"#c3ad7c",
			"#d69a59"
		].map((color, index) => ({
			start: index * 20,
			end: (index + 1) * 20,
			color,
			label: "변동성",
			inclusive: index === 3
		}));
		point = (value, radius) => {
			const angle = value * Math.PI / 100;
			return [Number((90 - radius * Math.cos(angle)).toFixed(6)), Number((74 - radius * Math.sin(angle)).toFixed(6))];
		};
		sourceBand = (classification) => [
			"extreme fear",
			"fear",
			"neutral",
			"greed",
			"extreme greed"
		].indexOf(classification.toLowerCase());
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/smoothChartPath.ts
/** Display geometry only: no dates, source values, resampling or persisted data.
* Monotone Hermite tangents are limited to keep both Bézier controls inside
* each pair's y range. The convex hull then forbids invented high/low extrema.
*/
function curveEdges(points) {
	if (points.some((p, i) => !Number.isFinite(p.x) || !Number.isFinite(p.y) || i > 0 && p.x <= points[i - 1].x)) return [];
	if (points.length < 2) return [];
	const slopes = points.slice(1).map((p, i) => (p.y - points[i].y) / (p.x - points[i].x));
	const tangents = points.map((_, i) => {
		if (i === 0) return slopes[0];
		if (i === points.length - 1) return slopes[i - 1];
		const a = slopes[i - 1], b = slopes[i];
		return a * b <= 0 ? 0 : 2 / (1 / a + 1 / b);
	});
	for (let i = 0; i < slopes.length; i++) {
		const slope = slopes[i];
		if (slope === 0) {
			tangents[i] = 0;
			tangents[i + 1] = 0;
			continue;
		}
		const limit = 3 * Math.abs(slope);
		for (const j of [i, i + 1]) tangents[j] = Math.sign(slope) * Math.min(Math.abs(tangents[j]), limit);
	}
	return slopes.map((_, i) => {
		const a = points[i], b = points[i + 1], dx = (b.x - a.x) / 3;
		const low = Math.min(a.y, b.y), high = Math.max(a.y, b.y);
		const clamp = (y) => Math.max(low, Math.min(high, y));
		return `C ${a.x + dx},${clamp(a.y + dx * tangents[i])} ${b.x - dx},${clamp(b.y - dx * tangents[i + 1])} ${key(b)}`;
	});
}
function smoothChartPath(points) {
	const edges = curveEdges(points);
	return edges.length ? `M ${key(points[0])} ${edges.join(" ")}` : "";
}
/** Preserve the source's solid segments; classify only missing edges as bridges.
* Shared tangents keep the visual curve continuous across the dashed bridges.
* Singleton observations remain markers, and can bound a missing edge.
*/
function smoothIndexChart(segments, points) {
	const groups = segments.map(parse);
	const all = points ?? groups.flat();
	const edges = curveEdges(all);
	const edgeMap = /* @__PURE__ */ new Map();
	for (let i = 0; i < edges.length; i++) edgeMap.set(`${key(all[i])}|${key(all[i + 1])}`, edges[i]);
	const solidEdges = /* @__PURE__ */ new Set();
	return {
		curves: groups.map((group, index) => {
			const commands = group.slice(1).map((p, i) => {
				const edge = `${key(group[i])}|${key(p)}`;
				solidEdges.add(edge);
				return edgeMap.get(edge) ?? "";
			});
			return {
				source: segments[index],
				d: group.length > 1 && commands.every(Boolean) ? `M ${key(group[0])} ${commands.join(" ")}` : ""
			};
		}),
		bridges: edges.flatMap((edge, i) => solidEdges.has(`${key(all[i])}|${key(all[i + 1])}`) ? [] : [`M ${key(all[i])} ${edge}`])
	};
}
var key, parse;
function init_smoothChartPath() {
	return (init_smoothChartPath = __esmMin((() => {
		key = (p) => `${p.x},${p.y}`;
		parse = (segment) => segment.trim() ? segment.trim().split(/\s+/).map((pair) => {
			const [x, y] = pair.split(",").map(Number);
			return {
				x,
				y
			};
		}) : [];
	})))();
}
//#endregion
export { VolatilityDial as a, init_useSvgReferenceLines as c, init_referenceChartAnnotations as d, referenceDrawingNeedsFocusReturn as f, SentimentDial as i, useSvgReferenceLines as l, smoothChartPath as n, init_SentimentDial as o, smoothIndexChart as r, init_reference_rate_details as s, init_smoothChartPath as t, createReferenceAnnotations as u };
