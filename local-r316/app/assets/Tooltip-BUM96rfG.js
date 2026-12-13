import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CZfz5u6y.js";
import { t as require_react_dom } from "./react-dom-BiGC2Pn_.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-DGNy_2Nv.js";
import { a as init_tooltip_layout, i as getTooltipAnchorRect, n as calculateTooltipPosition, t as TOOLTIP_LAYOUT } from "./tooltip-layout-DtgxRj_2.js";
//#region ../../../../workspace/stockpin-goal-b/web-editor-20261211/node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData, Check;
function init_check() {
	return (init_check = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "check",
			size: 24,
			node: [["path", {
				d: "M20 6 9 17l-5-5",
				key: "1gmf2c"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		Check = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region src/components/ui/tooltip.css
function init_tooltip() {
	return (init_tooltip = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/tooltip.css?v=9d2948de76a0c1577da0fb21b78549417f2fbe4c5c47b35e00c6977061da232d";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/components/ui/tooltip-owner.ts
function acquireTooltip(doc, id, dismiss) {
	const previous = owners.get(doc);
	if (previous && previous.id !== id) previous.dismiss();
	owners.set(doc, {
		id,
		dismiss
	});
	return () => {
		if (owners.get(doc)?.id === id) owners.delete(doc);
	};
}
var owners;
function init_tooltip_owner() {
	return (init_tooltip_owner = __esmMin((() => {
		owners = /* @__PURE__ */ new WeakMap();
	})))();
}
//#endregion
//#region src/components/ui/tooltip-policy.ts
/** The accessible name stays on the control even when its visual hint is omitted. */
function allowActionTooltip(label, visibleText) {
	const name = label.trim(), visible = visibleText.trim();
	return !!name && !/뒤로(?:\s*가기)?|돌아가기|^닫기$/.test(name) && (!visible || visible !== name);
}
function init_tooltip_policy() {
	return (init_tooltip_policy = __esmMin((() => {})))();
}
//#endregion
//#region src/components/ui/Tooltip.tsx
/** Passive action hint, never an interactive dialog or a second accessible name. */
function Tooltip({ anchor, children, onDismiss, className, kind, decorative = true }) {
	const panel = (0, import_react.useRef)(null), owner = (0, import_react.useRef)(Symbol("tooltip"));
	const button = anchor.current;
	const container = button?.closest("dialog") ?? button?.ownerDocument.body;
	const information = button?.getAttribute("data-info-tooltip") === "true";
	const eligible = kind === "action" || information || button?.getAttribute("data-supplemental-tooltip") === "true" || button?.getAttribute("data-icon-name-tooltip") === "true";
	const meaningful = information || typeof children !== "string" || allowActionTooltip(children, button?.innerText ?? "");
	(0, import_react.useLayoutEffect)(() => {
		const trigger = anchor.current, node = panel.current, win = trigger?.ownerDocument.defaultView;
		if (!trigger || !node || !win) return;
		const doc = trigger.ownerDocument, viewport = win.visualViewport;
		const dismiss = () => {
			node.style.visibility = "hidden";
			onDismiss();
		};
		const release = acquireTooltip(doc, owner.current, dismiss);
		let disposed = false;
		const position = () => {
			if (disposed) return;
			const rect = getTooltipAnchorRect(trigger), left = viewport?.offsetLeft ?? 0, top = viewport?.offsetTop ?? 0;
			const width = viewport?.width ?? win.innerWidth, height = viewport?.height ?? win.innerHeight;
			node.style.maxWidth = `${Math.min(TOOLTIP_LAYOUT.maxWidth, Math.max(0, width - TOOLTIP_LAYOUT.safeMargin * 2))}px`;
			const size = node.getBoundingClientRect();
			const rail = trigger.closest("#primary-navigation");
			const x = trigger.getBoundingClientRect().right + TOOLTIP_LAYOUT.gap;
			const edge = TOOLTIP_LAYOUT.safeMargin;
			const p = rail && x + size.width <= left + width - edge ? {
				side: "right",
				left: x,
				top: Math.max(top + edge, Math.min((rect.top + rect.bottom - size.height) / 2, top + height - edge - size.height))
			} : calculateTooltipPosition(rect, size, {
				width,
				height,
				left,
				top
			});
			node.dataset.side = p.side;
			node.style.left = `${p.left}px`;
			node.style.top = `${p.top}px`;
			node.style.visibility = "visible";
		};
		const escape = (event) => {
			if (event.key === "Escape" && !event.isComposing && event.keyCode !== 229) dismiss();
		};
		const pointer = (event) => {
			if (!trigger.contains(event.target)) dismiss();
		};
		const activate = () => dismiss();
		position();
		win.addEventListener("scroll", position, true);
		win.addEventListener("resize", position);
		viewport?.addEventListener("scroll", position);
		viewport?.addEventListener("resize", position);
		doc.addEventListener("keydown", escape);
		doc.addEventListener("pointerover", pointer, true);
		doc.addEventListener("pointerdown", activate, true);
		doc.addEventListener("focusin", pointer, true);
		doc.addEventListener("click", activate, true);
		const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
		observer?.observe(trigger);
		observer?.observe(node);
		const glyph = trigger.querySelector("svg");
		if (glyph) observer?.observe(glyph);
		const frame = win.requestAnimationFrame(position);
		doc.fonts?.ready.then(position);
		doc.fonts?.addEventListener("loadingdone", position);
		trigger.addEventListener("transitionend", position);
		return () => {
			disposed = true;
			win.cancelAnimationFrame(frame);
			doc.fonts?.removeEventListener("loadingdone", position);
			trigger.removeEventListener("transitionend", position);
			release();
			win.removeEventListener("scroll", position, true);
			win.removeEventListener("resize", position);
			viewport?.removeEventListener("scroll", position);
			viewport?.removeEventListener("resize", position);
			doc.removeEventListener("keydown", escape);
			doc.removeEventListener("pointerover", pointer, true);
			doc.removeEventListener("pointerdown", activate, true);
			doc.removeEventListener("focusin", pointer, true);
			doc.removeEventListener("click", activate, true);
			observer?.disconnect();
		};
	}, [
		anchor,
		onDismiss,
		children
	]);
	if (!container || !eligible || !meaningful) return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		ref: panel,
		className: `icon-tooltip shared-icon-tooltip${className ? ` ${className}` : ""}`,
		"aria-hidden": decorative ? "true" : void 0,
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
		init_tooltip_owner();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { Check as a, init_tooltip_policy as i, init_Tooltip as n, init_check as o, allowActionTooltip as r, Tooltip as t };
