import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
import { a as init_tooltip_layout, r as centeredTooltipLeft, t as TOOLTIP_LAYOUT } from "./tooltip-layout-DFMQhwee.js";
//#region src/components/ui/surface-tokens.css
function init_surface_tokens() {
	return (init_surface_tokens = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/surface-tokens.css?v=3619427769f67381a9d9709b7ef6c16ea12d102ce43dad5caefcb4e4ac8a8422";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/components/ui/surfaces.tsx
/** Role presentation only. Existing callers retain open/close, dirty/busy, storage and focus ownership. */
function surfaceFramePresentation(role) {
	return {
		boxSizing: "border-box",
		background: "var(--sp-surface-background)",
		color: "var(--text)",
		border: role === "confirmation" || role === "settings" || role === "detail" ? "var(--sp-modal-border)" : "var(--sp-popover-border)"
	};
}
function surfacePresentation(role, exception) {
	const modal = role === "confirmation" || role === "settings" || role === "detail";
	const common = {
		...surfaceFramePresentation(role),
		borderRadius: `var(--sp-${role}-radius)`,
		padding: `var(--sp-${role}-padding)`,
		fontSize: "var(--sp-surface-font-size)",
		lineHeight: "var(--sp-surface-line-height)",
		boxShadow: "none"
	};
	if (exception) return {
		boxSizing: "border-box",
		background: common.background,
		color: common.color
	};
	return {
		...common,
		...modal ? {
			width: `min(var(--sp-${role}-width), calc(100vw - 32px))`,
			maxWidth: "calc(100vw - 32px)",
			maxHeight: "calc(100dvh - 32px)",
			...role === "settings" ? {} : { overflow: "auto" }
		} : { maxWidth: `min(var(--sp-${role}-width), calc(100vw - 24px))` }
	};
}
function popover(role) {
	return (0, import_react$1.forwardRef)(function RoleSurface({ as = "div", className = "", style, surfaceException, ...props }, ref) {
		return (0, import_react$1.createElement)(as, {
			...props,
			ref,
			className: `sp-surface ${className}`.trim(),
			"data-surface-role": role,
			"data-surface-exception": surfaceException,
			style: {
				...style,
				...surfacePresentation(role, surfaceException)
			}
		});
	});
}
function modal(role) {
	return (0, import_react$1.forwardRef)(function RoleModal({ className = "", style, surfaceException, ...props }, ref) {
		return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("dialog", {
			...props,
			ref,
			className: `sp-surface ${className}`.trim(),
			"data-surface-role": role,
			"data-surface-exception": surfaceException,
			style: {
				...style,
				...surfacePresentation(role, surfaceException),
				...role === "selection" ? {
					width: "min(var(--sp-selection-width), calc(100vw - 32px))",
					maxHeight: "calc(100dvh - 32px)",
					overflow: "auto"
				} : {},
				...props["data-surface-layout"] === "input" ? { width: "min(var(--sp-confirmation-width), calc(100vw - 32px))" } : {}
			}
		});
	});
}
var import_react$1, import_jsx_runtime$1, FramedModal, InformationPopover, MenuPopover, SelectionPopover, SelectionModal, ConfirmationModal, SettingsModal, DetailModal;
function init_surfaces() {
	return (init_surfaces = __esmMin((() => {
		import_react$1 = require_react();
		init_surface_tokens();
		import_jsx_runtime$1 = require_jsx_runtime();
		FramedModal = (0, import_react$1.forwardRef)(function FramedModal({ surfaceRole = "detail", style, ...props }, ref) {
			return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("dialog", {
				...props,
				ref,
				"data-shared-dialog-frame": surfaceRole,
				style: {
					...style,
					...surfaceFramePresentation(surfaceRole)
				}
			});
		});
		InformationPopover = popover("information");
		MenuPopover = popover("menu");
		SelectionPopover = popover("selection");
		popover("detail");
		popover("notification");
		SelectionModal = modal("selection");
		ConfirmationModal = modal("confirmation");
		SettingsModal = modal("settings");
		DetailModal = modal("detail");
	})))();
}
//#endregion
//#region src/components/ui/native-popover-layer.ts
/** Keep DOM, style inheritance and existing focus/hover owners; never create a modal. */
function syncNativePopover(node, requested, enabled = true) {
	if (!node || typeof node.showPopover !== "function" || typeof node.hidePopover !== "function") return false;
	const visible = enabled && requested && node.isConnected;
	if (visible) {
		node.setAttribute("popover", "manual");
		if (!node.matches(":popover-open")) node.showPopover();
	} else {
		if (node.matches(":popover-open")) node.hidePopover();
		if (!enabled) node.removeAttribute("popover");
	}
	return visible && node.matches(":popover-open");
}
function init_native_popover_layer() {
	return (init_native_popover_layer = __esmMin((() => {})))();
}
//#endregion
//#region src/components/portfolio/WidgetMetricHelp.css
function init_WidgetMetricHelp() {
	return (init_WidgetMetricHelp = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/portfolio/WidgetMetricHelp.css?v=ace7cadfb920e8eabff14113f122ff67c06e86409c205b5a429a01429d1f15b2";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/components/portfolio/WidgetMetricHelp.tsx
/** Pure local disclosure; no data, provider or web-only dependencies. */
function WidgetMetricHelp({ label, children, disabled = false, description, floating = true, compact = false, maxWidthPx, triggerText, activation = "hover-focus" }) {
	const [open, setOpen] = (0, import_react.useState)(false), root = (0, import_react.useRef)(null), trigger = (0, import_react.useRef)(null), pinned = (0, import_react.useRef)(false), dismissed = (0, import_react.useRef)(false), id = (0, import_react.useId)();
	const panel = (0, import_react.useRef)(null), leaveTimer = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => () => {
		if (leaveTimer.current) clearTimeout(leaveTimer.current);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		syncNativePopover(panel.current, open && !disabled, floating);
	}, [
		open,
		disabled,
		floating
	]);
	(0, import_react.useLayoutEffect)(() => {
		if (!open || disabled || !floating || !trigger.current || !panel.current) return;
		const win = trigger.current.ownerDocument.defaultView;
		if (!win) return;
		const r = trigger.current.getBoundingClientRect(), p = panel.current;
		const defaultWidth = compact ? 420 : 320, cap = typeof maxWidthPx === "number" && Number.isFinite(maxWidthPx) && maxWidthPx > 0 ? maxWidthPx : defaultWidth;
		const viewportWidth = Number.isFinite(win.innerWidth) ? win.innerWidth : 0;
		const width = Math.max(0, Math.min(TOOLTIP_LAYOUT.maxWidth, defaultWidth, cap, viewportWidth - TOOLTIP_LAYOUT.safeMargin * 2));
		p.style.position = "fixed";
		p.style.inset = "auto";
		p.style.width = "max-content";
		p.style.maxWidth = `${width}px`;
		const fitted = Math.min(width, Math.ceil(p.getBoundingClientRect().width) || width);
		p.style.width = `${fitted}px`;
		p.style.left = `${centeredTooltipLeft(r, fitted, viewportWidth)}px`;
		p.style.maxHeight = `${Math.max(0, win.innerHeight - 32)}px`;
		const height = p.getBoundingClientRect().height;
		const gap = TOOLTIP_LAYOUT.gap;
		const below = Math.max(0, win.innerHeight - r.bottom - gap - 16), above = Math.max(0, r.top - gap - 16);
		const lower = height <= below || below >= above;
		p.style.maxHeight = `${lower ? below : above}px`;
		p.style.top = lower ? `${r.bottom + gap}px` : "auto";
		p.style.bottom = lower ? "auto" : `${win.innerHeight - r.top + gap}px`;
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
			if (leaveTimer.current) {
				clearTimeout(leaveTimer.current);
				leaveTimer.current = void 0;
			}
			if (disabled || activation === "explicit") return;
			dismissed.current = false;
			setOpen(true);
		},
		onMouseLeave: () => {
			dismissed.current = false;
			if (leaveTimer.current) clearTimeout(leaveTimer.current);
			leaveTimer.current = setTimeout(() => {
				leaveTimer.current = void 0;
				if (!pinned.current && !root.current?.contains(document.activeElement)) close();
			}, 160);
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
				"aria-label": activation === "explicit" && triggerText ? `${label} ${triggerText} 도움말` : `${label} 의미 도움말`,
				"aria-expanded": open && !disabled,
				"aria-describedby": description ? `${id}-description` : id,
				onFocus: () => {
					if (activation !== "explicit" && !disabled && !dismissed.current) setOpen(true);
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InformationPopover, {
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
		init_surfaces();
		import_react = require_react();
		init_WidgetMetricHelp();
		init_tooltip_layout();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { ConfirmationModal as a, InformationPopover as c, SelectionPopover as d, SettingsModal as f, syncNativePopover as i, MenuPopover as l, surfaceFramePresentation as m, init_WidgetMetricHelp$1 as n, DetailModal as o, init_surfaces as p, init_native_popover_layer as r, FramedModal as s, WidgetMetricHelp as t, SelectionModal as u };
