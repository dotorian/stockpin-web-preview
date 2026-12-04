import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { c as init_AppIcon, i as AppIcon } from "./tooltip-layout-CNctNBCm.js";
import { i as init_x, n as init_WidgetMetricHelp, r as X, t as WidgetMetricHelp } from "./WidgetMetricHelp-C6QCYnNb.js";
import { n as init_Tooltip, t as Tooltip } from "./Tooltip-aysbwSwX.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/market-named-panel.css
function init_market_named_panel() {
	return (init_market_named_panel = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-named-panel.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/MarketNamedPanel.tsx
/** Replaces native disclosure UI only;controlled consumers retain their existing owner.
* Children remain mounted like closed details,so drafts and nested reading state survive.
*/
function MarketNamedPanel({ title, children, className, open, defaultOpen = false, onOpenChange }) {
	const id = (0, import_react$2.useId)(), [localOpen, setLocalOpen] = (0, import_react$2.useState)(defaultOpen), expanded = open ?? localOpen;
	function toggle() {
		const next = !expanded;
		if (open === void 0) setLocalOpen(next);
		onOpenChange?.(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime$2.jsxs)("div", {
		className: ["market-named-panel", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("button", {
			type: "button",
			className: "market-named-panel-toggle",
			"aria-expanded": expanded,
			"aria-controls": id,
			onClick: toggle,
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime$2.jsx)("div", {
			id,
			className: "market-named-panel-content",
			hidden: !expanded,
			children
		})]
	});
}
var import_react$2, import_jsx_runtime$2;
function init_MarketNamedPanel() {
	return (init_MarketNamedPanel = __esmMin((() => {
		import_react$2 = require_react();
		init_market_named_panel();
		import_jsx_runtime$2 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/market-data-help.css
function init_market_data_help() {
	return (init_market_data_help = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-data-help.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/MarketDataHelp.tsx
/** Optional compact projection; unspecified callers keep the original presentation. */
function marketHelpProjection(expanded, expandedMaxWidthPx, receiptPlacement = "always") {
	return {
		maxWidthPx: expanded ? typeof expandedMaxWidthPx === "number" && Number.isFinite(expandedMaxWidthPx) && expandedMaxWidthPx > 0 ? Math.min(420, expandedMaxWidthPx) : 420 : 280,
		receiptInExpanded: receiptPlacement === "expanded"
	};
}
/** Keep the basis and receipt distinct; date-only observations never acquire invented times. */
function MarketDataHelp({ label, children, summary, brief, asOf, receivedAt, sourceUrl, lead, basisLabel = "기준", sourceLabel = "출처", basisNote, expandedMaxWidthPx, receiptPlacement = "always", sourcePlacement = "footer", clockPlacement = "always", disabled = false, description, floating = true, compact = true }) {
	const [expanded, setExpanded] = (0, import_react$1.useState)(false), expandedId = (0, import_react$1.useId)();
	const lines = summary ?? [
		`${label} · 지표 설명`,
		"공급·기준·수신은 상세에서 확인",
		"미확인은 숫자로 채우지 않음"
	];
	const format = (value) => new Intl.DateTimeFormat("sv-SE", {
		timeZone: "Asia/Seoul",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(new Date(value)).replaceAll("-", ".");
	const validReceipt = !!receivedAt && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(receivedAt) && Number.isFinite(Date.parse(receivedAt));
	const dateOnly = !!asOf && /^\d{4}-\d{2}-\d{2}$/.test(asOf);
	const validBasis = !!asOf && Number.isFinite(Date.parse(asOf)) && (!dateOnly || new Date(asOf).toISOString().slice(0, 10) === asOf);
	const basis = validBasis ? dateOnly ? asOf.replaceAll("-", ".") : format(asOf) : "미확인";
	const source = sourceUrl?.startsWith("https://") ? sourceUrl : null;
	const projection = marketHelpProjection(expanded, expandedMaxWidthPx, receiptPlacement);
	const receipt = /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
		className: "market-help-received",
		children: validReceipt ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: ["수신 시각 ", /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
			dateTime: receivedAt,
			"data-clock": "received",
			"aria-description": "원문 수신시각 · 한국시간(KST) 표시",
			children: format(receivedAt)
		})] }) : "수신 시각 미확인"
	});
	const more = /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("button", {
		type: "button",
		className: "market-help-more",
		"aria-expanded": expanded,
		"aria-controls": expandedId,
		"aria-label": `${label} ${expanded ? "추가 설명 접기" : "추가 설명 더 보기"}`,
		onClick: () => setExpanded((value) => !value),
		children: expanded ? "접기" : "더 보기"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
		className: "market-data-help",
		children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(WidgetMetricHelp, {
			label,
			disabled,
			description,
			floating,
			compact: brief ? false : compact,
			maxWidthPx: projection.maxWidthPx,
			children: [
				brief ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
					className: "market-help-summary-line",
					style: {
						whiteSpace: "normal",
						display: "block"
					},
					children: brief
				}), lead && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
					className: "market-help-lead",
					children: lead
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: lines.filter((line) => line.trim().length > 0).map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", {
					className: "market-help-summary-line",
					children: line
				}, i)) }),
				expanded && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					id: expandedId,
					className: "market-help-expanded",
					role: "region",
					"aria-label": `${label} 추가 설명`,
					children: [children, projection.receiptInExpanded && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("div", {
						className: "market-help-summary-line market-help-clock",
						"aria-label": `${label} 수신 시각`,
						children: receipt
					})]
				}),
				(clockPlacement === "always" || expanded) && (asOf !== void 0 || receivedAt !== void 0 || basisNote !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "market-help-summary-line market-help-clock",
					"aria-label": `${label} 자료 시각`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
							className: "market-help-basis",
							children: validBasis ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [
								basisLabel,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("time", {
									dateTime: asOf,
									"data-clock": "basis",
									"aria-description": dateOnly ? "원문 기준일 · 정확한 시각 미제공" : "원문 기준시각 · 한국시간(KST) 표시",
									children: basis
								})
							] }) : `${basisLabel} 미확인`
						}),
						basisNote && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
							className: "market-help-basis-note",
							children: basisNote
						}),
						!projection.receiptInExpanded && receipt
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("div", {
					className: "market-help-actions",
					children: [brief && sourcePlacement !== "inline" && /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
						className: "market-help-links",
						children: source ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("a", {
							href: source,
							target: "_blank",
							rel: "noopener noreferrer",
							children: sourceLabel
						}) : /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", { children: "출처 미확인" })
					}), more]
				})
			]
		})
	});
}
/** Read-only projection of the existing average result; no date or price calculation. */
function MarketAverageHelp({ label, windows, kind, itemHelp, children }) {
	if (!windows.length) return null;
	const explain = (w) => {
		const available = w.status === "observations" && w.display !== null;
		const period = w.period === "3m" ? "3개월" : "1주일";
		const actual = w.observedStart && w.observedEnd ? `${w.observedStart}–${w.observedEnd}` : "없음";
		const reason = available ? "" : ` · 자료 부족: ${w.count === 0 ? "유효 관측 없음" : kind === "yield" && w.count < 2 ? "유효 관측 2개 미만" : "요청 기간 원자료 범위 또는 결측 조건 미충족"}`;
		return `${period} 평균 ${available ? w.display : "자료 부족"} · ${kind === "yield" ? "연율 %" : w.unit ?? "단위 미확인"} · 요청 ${w.start}–${w.end} · 실제 ${actual} · 관측 ${w.count}개${reason}`;
	};
	const lines = windows.map(explain);
	const concise = windows.map((w) => `${w.period === "3m" ? "3개월" : "1주일"} 평균 ${w.status === "observations" && w.display !== null ? w.display : "자료 부족"}${kind === "rate" ? ` · ${w.unit ?? "단위 미확인"}` : ""}`);
	const meaning = kind === "yield" ? "연율 수익률 관측의 산술평균이며 채권 가격평균·투자수익률이 아닙니다." : "참고율 평균이며 거래용 환율·포트폴리오 환산값이 아닙니다.";
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(MarketDataHelp, {
		label: itemHelp ? label : `${label} 평균`,
		brief: itemHelp?.brief,
		asOf: itemHelp?.asOf,
		receivedAt: itemHelp?.receivedAt,
		sourceUrl: itemHelp?.sourceUrl,
		lead: itemHelp ? /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(import_jsx_runtime$1.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: concise.join(" · ") }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: meaning })] }) : void 0,
		summary: [
			concise[0],
			concise.slice(1).join(" · "),
			meaning
		],
		description: `${label} 평균의 요청 기간, 실제 관측 기간, 표본 수와 자료 부족 사유`,
		children: [
			lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: line }, i)),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "1주일은 원천 기준일을 포함한 7달력일, 3개월은 달력상 3개월 전 경계의 다음 날부터 기준일까지입니다. 차트 표시기간과 다를 수 있으며 결측·휴장 완전성은 미확인입니다. 원자료를 보간하거나 휴일 값을 채우지 않습니다." }),
			children
		]
	});
}
var import_react$1, import_jsx_runtime$1;
function init_MarketDataHelp() {
	return (init_MarketDataHelp = __esmMin((() => {
		import_react$1 = require_react();
		init_WidgetMetricHelp();
		init_market_data_help();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/ui/icon-button.css
function init_icon_button() {
	return (init_icon_button = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/icon-button.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/ui/IconButton.tsx
function isSupplementalHint(label, tooltip) {
	return typeof tooltip === "string" && tooltip.trim().length > 0 && tooltip.trim() !== label.trim();
}
var import_react, import_jsx_runtime, IconButton, CloseButton;
function init_IconButton() {
	return (init_IconButton = __esmMin((() => {
		import_react = require_react();
		init_x();
		init_AppIcon();
		init_Tooltip();
		init_icon_button();
		import_jsx_runtime = require_jsx_runtime();
		IconButton = (0, import_react.forwardRef)(function IconButton({ label, icon, tooltip, tooltipKind, title, type = "button", className = "", disabled, onPointerEnter, onPointerLeave, onFocus, onBlur, children: _children, ...props }, ref) {
			const button = (0, import_react.useRef)(null);
			(0, import_react.useImperativeHandle)(ref, () => button.current, []);
			const [hovered, setHovered] = (0, import_react.useState)(false);
			const [focused, setFocused] = (0, import_react.useState)(false);
			const [dismissed, setDismissed] = (0, import_react.useState)(false);
			const dismiss = (0, import_react.useCallback)(() => setDismissed(true), []);
			const information = props["data-info-tooltip"] === "true";
			const iconName = tooltipKind === "icon-name" && typeof tooltip === "string" && tooltip.trim().length > 0;
			const supplemental = !iconName && isSupplementalHint(label, tooltip);
			const show = (information || supplemental || iconName) && !!tooltip && !disabled && !dismissed && (hovered || focused);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				...props,
				"data-icon-name-tooltip": iconName ? "true" : void 0,
				"data-supplemental-tooltip": supplemental ? "true" : void 0,
				ref: button,
				type,
				disabled,
				className: `icon-button shared-icon-button ${className}`.trim(),
				"aria-label": label,
				title: information && !tooltip ? title : void 0,
				onPointerEnter: (event) => {
					if (!disabled) {
						setHovered(true);
						setDismissed(false);
					}
					onPointerEnter?.(event);
				},
				onPointerLeave: (event) => {
					setHovered(false);
					onPointerLeave?.(event);
				},
				onFocus: (event) => {
					if (!disabled) {
						setFocused(true);
						setDismissed(false);
					}
					onFocus?.(event);
				},
				onBlur: (event) => {
					setFocused(false);
					onBlur?.(event);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon })
			}), show && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
				anchor: button,
				onDismiss: dismiss,
				children: tooltip
			})] });
		});
		CloseButton = (0, import_react.forwardRef)(function CloseButton({ tooltip = "닫기", ...props }, ref) {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				...props,
				ref,
				icon: X,
				tooltip
			});
		});
	})))();
}
//#endregion
export { MarketDataHelp as a, init_MarketNamedPanel as c, MarketAverageHelp as i, IconButton as n, init_MarketDataHelp as o, init_IconButton as r, MarketNamedPanel as s, CloseButton as t };
