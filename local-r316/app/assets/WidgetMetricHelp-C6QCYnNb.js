import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-BOfDckYM.js";
import { n as centeredTooltipLeft, r as init_tooltip_layout, t as TOOLTIP_LAYOUT } from "./tooltip-layout-CNctNBCm.js";
//#region ../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData, X;
function init_x() {
	return (init_x = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "x",
			size: 24,
			node: [["path", {
				d: "M18 6 6 18",
				key: "1bl5f8"
			}], ["path", {
				d: "m6 6 12 12",
				key: "d8bk6v"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		X = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/portfolio/WidgetMetricHelp.css
function init_WidgetMetricHelp() {
	return (init_WidgetMetricHelp = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/portfolio/WidgetMetricHelp.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/portfolio/WidgetMetricHelp.tsx
/** Pure local disclosure; no data, provider or web-only dependencies. */
function WidgetMetricHelp({ label, children, disabled = false, description, floating = false, compact = false, maxWidthPx, triggerText }) {
	const [open, setOpen] = (0, import_react.useState)(false), root = (0, import_react.useRef)(null), trigger = (0, import_react.useRef)(null), pinned = (0, import_react.useRef)(false), dismissed = (0, import_react.useRef)(false), id = (0, import_react.useId)();
	const panel = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (!open || !floating || !trigger.current || !panel.current) return;
		const win = trigger.current.ownerDocument.defaultView;
		if (!win) return;
		const r = trigger.current.getBoundingClientRect(), p = panel.current;
		const defaultWidth = compact ? 420 : 320, cap = typeof maxWidthPx === "number" && Number.isFinite(maxWidthPx) && maxWidthPx > 0 ? maxWidthPx : defaultWidth;
		const viewportWidth = Number.isFinite(win.innerWidth) ? win.innerWidth : 0;
		const width = Math.max(0, Math.min(TOOLTIP_LAYOUT.maxWidth, defaultWidth, cap, viewportWidth - TOOLTIP_LAYOUT.safeMargin * 2));
		p.style.width = `${width}px`;
		p.style.left = `${centeredTooltipLeft(r, width, viewportWidth)}px`;
		p.style.maxHeight = `${Math.max(0, win.innerHeight - 32)}px`;
		const height = p.getBoundingClientRect().height;
		const below = Math.max(0, win.innerHeight - r.bottom - 16), above = Math.max(0, r.top - 16);
		const lower = height <= below || below >= above;
		p.style.maxHeight = `${lower ? below : above}px`;
		p.style.top = lower ? `${r.bottom}px` : "auto";
		p.style.bottom = lower ? "auto" : `${win.innerHeight - r.top}px`;
	}, [
		open,
		floating,
		compact,
		maxWidthPx
	]);
	const close = () => {
		setOpen(false);
		pinned.current = false;
	};
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const outside = (event) => {
			if (!root.current?.contains(event.target)) {
				setOpen(false);
				pinned.current = false;
			}
		};
		const escape = (event) => {
			if (event.key !== "Escape" || event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
			const active = document.activeElement, ownsFocus = !!root.current?.contains(active);
			if (!ownsFocus && active !== document.body) return;
			event.preventDefault();
			event.stopPropagation();
			setOpen(false);
			pinned.current = false;
			dismissed.current = true;
			if (ownsFocus) trigger.current?.focus();
		};
		const repositionClose = (event) => {
			if (floating && !root.current?.contains(event.target)) close();
		};
		if (floating) {
			document.addEventListener("scroll", repositionClose, true);
			window.addEventListener("resize", close);
		}
		document.addEventListener("pointerdown", outside);
		document.addEventListener("focusin", outside);
		document.addEventListener("keydown", escape);
		return () => {
			if (floating) {
				document.removeEventListener("scroll", repositionClose, true);
				window.removeEventListener("resize", close);
			}
			document.removeEventListener("pointerdown", outside);
			document.removeEventListener("focusin", outside);
			document.removeEventListener("keydown", escape);
		};
	}, [
		open,
		floating,
		compact
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: root,
		className: `widget-metric-help${floating ? " widget-metric-help-floating" : ""}${compact ? " widget-metric-help-compact" : ""}`,
		onKeyDown: (event) => {
			if (event.key === "Escape" && open && !event.defaultPrevented && !event.nativeEvent.isComposing && event.nativeEvent.keyCode !== 229) {
				event.preventDefault();
				event.stopPropagation();
				dismissed.current = true;
				close();
				trigger.current?.focus();
			}
		},
		onMouseEnter: () => {
			if (disabled) return;
			dismissed.current = false;
			setOpen(true);
		},
		onMouseLeave: () => {
			dismissed.current = false;
			if (!pinned.current && !root.current?.contains(document.activeElement)) close();
		},
		onBlur: (event) => {
			if (!event.currentTarget.contains(event.relatedTarget)) {
				dismissed.current = false;
				close();
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				ref: trigger,
				type: "button",
				disabled,
				className: "widget-metric-help-trigger",
				"data-trigger-text": triggerText === void 0 ? void 0 : true,
				"aria-label": `${label} 의미 도움말`,
				"aria-expanded": open && !disabled,
				"aria-describedby": description ? `${id}-description` : id,
				onFocus: () => {
					if (!disabled && !dismissed.current) setOpen(true);
				},
				onClick: () => {
					if (disabled) return;
					if (pinned.current) {
						dismissed.current = true;
						close();
					} else {
						dismissed.current = false;
						pinned.current = true;
						setOpen(true);
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: triggerText ?? "i"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: panel,
				id,
				role: "region",
				"aria-label": `${label} 안내`,
				tabIndex: 0,
				className: "widget-metric-help-panel",
				hidden: !open || disabled,
				children
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				id: `${id}-description`,
				hidden: true,
				children: description
			})
		]
	});
}
var import_react, import_jsx_runtime;
function init_WidgetMetricHelp$1() {
	return (init_WidgetMetricHelp$1 = __esmMin((() => {
		import_react = require_react();
		init_WidgetMetricHelp();
		init_tooltip_layout();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { init_x as i, init_WidgetMetricHelp$1 as n, X as r, WidgetMetricHelp as t };
