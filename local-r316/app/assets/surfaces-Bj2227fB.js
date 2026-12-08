import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-dIOOiOwr.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/components/ui/surface-tokens.css
function init_surface_tokens() {
	return (init_surface_tokens = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/surface-tokens.css?v=31e56693fa56d5dc04c172b2a47796902134a67cf599fc002117c4d491d02013";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/components/ui/surfaces.tsx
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
	return (0, import_react.forwardRef)(function RoleSurface({ as = "div", className = "", style, surfaceException, ...props }, ref) {
		return (0, import_react.createElement)(as, {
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
	return (0, import_react.forwardRef)(function RoleModal({ className = "", style, surfaceException, ...props }, ref) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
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
var import_react, import_jsx_runtime, FramedModal, InformationPopover, MenuPopover, SelectionPopover, SelectionModal, ConfirmationModal, SettingsModal, DetailModal;
function init_surfaces() {
	return (init_surfaces = __esmMin((() => {
		import_react = require_react();
		init_surface_tokens();
		import_jsx_runtime = require_jsx_runtime();
		FramedModal = (0, import_react.forwardRef)(function FramedModal({ surfaceRole = "detail", style, ...props }, ref) {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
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
export { MenuPopover as a, SettingsModal as c, InformationPopover as i, init_surfaces as l, DetailModal as n, SelectionModal as o, FramedModal as r, SelectionPopover as s, ConfirmationModal as t, surfaceFramePresentation as u };
