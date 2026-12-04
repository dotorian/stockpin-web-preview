import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { t as require_react_dom } from "./react-dom-nr6wUBgj.js";
import { n as centeredTooltipLeft, r as init_tooltip_layout, t as TOOLTIP_LAYOUT } from "./tooltip-layout-CNctNBCm.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/ui/tooltip.css
function init_tooltip() {
	return (init_tooltip = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/tooltip.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/components/ui/Tooltip.tsx
/** Visual action hint only: the button's label already supplies its name. */
function Tooltip({ anchor, children, onDismiss, className }) {
	const panel = (0, import_react.useRef)(null);
	const button = anchor.current;
	const container = button?.closest("dialog") ?? button?.ownerDocument.body;
	(0, import_react.useLayoutEffect)(() => {
		const trigger = anchor.current, node = panel.current;
		const win = trigger?.ownerDocument.defaultView;
		if (!trigger || !node || !win) return;
		const doc = trigger.ownerDocument, viewport = win.visualViewport;
		const position = () => {
			const rect = trigger.getBoundingClientRect();
			const left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
			const width = viewport?.width ?? win.innerWidth, height = viewport?.height ?? win.innerHeight;
			const margin = TOOLTIP_LAYOUT.safeMargin, gap = 6;
			node.style.maxWidth = `${Math.min(TOOLTIP_LAYOUT.maxWidth, Math.max(0, width - margin * 2))}px`;
			const size = node.getBoundingClientRect();
			const x = centeredTooltipLeft(rect, size.width, width, left);
			const below = rect.bottom + gap;
			const side = below + size.height <= top + height - margin ? "bottom" : "top";
			const y = side === "bottom" ? below : rect.top - gap - size.height;
			node.dataset.side = side;
			node.style.left = `${x}px`;
			node.style.top = `${Math.max(top + margin, Math.min(y, top + height - margin - size.height))}px`;
			node.style.visibility = "visible";
		};
		const escape = (event) => {
			if (event.key === "Escape") onDismiss();
		};
		position();
		win.addEventListener("scroll", position, true);
		win.addEventListener("resize", position);
		viewport?.addEventListener("scroll", position);
		viewport?.addEventListener("resize", position);
		doc.addEventListener("keydown", escape);
		const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
		observer?.observe(trigger);
		observer?.observe(node);
		return () => {
			win.removeEventListener("scroll", position, true);
			win.removeEventListener("resize", position);
			viewport?.removeEventListener("scroll", position);
			viewport?.removeEventListener("resize", position);
			doc.removeEventListener("keydown", escape);
			observer?.disconnect();
		};
	}, [
		anchor,
		onDismiss,
		children
	]);
	if (!container || !(button?.getAttribute("data-info-tooltip") === "true" || button?.getAttribute("data-supplemental-tooltip") === "true" || button?.getAttribute("data-icon-name-tooltip") === "true")) return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: panel,
		className: `icon-tooltip shared-icon-tooltip${className ? ` ${className}` : ""}`,
		"aria-hidden": "true",
		style: { visibility: "hidden" },
		children
	}), container);
}
var import_react, import_react_dom, import_jsx_runtime;
function init_Tooltip() {
	return (init_Tooltip = __esmMin((() => {
		import_react = require_react();
		import_react_dom = require_react_dom();
		init_tooltip();
		init_tooltip_layout();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { init_Tooltip as n, Tooltip as t };
