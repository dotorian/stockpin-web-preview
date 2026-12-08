import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-dIOOiOwr.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/market-named-panel.css
function init_market_named_panel() {
	return (init_market_named_panel = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-named-panel.css?v=f71d0cf19b542b87647ef535e7646085795305b9af144bf7e907645b705a7bad";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/MarketNamedPanel.tsx
/** Replaces native disclosure UI only;controlled consumers retain their existing owner.
* Children remain mounted like closed details,so drafts and nested reading state survive.
*/
function MarketNamedPanel({ title, children, className, open, defaultOpen = false, onOpenChange }) {
	const id = (0, import_react.useId)(), [localOpen, setLocalOpen] = (0, import_react.useState)(defaultOpen), expanded = open ?? localOpen;
	function toggle() {
		const next = !expanded;
		if (open === void 0) setLocalOpen(next);
		onOpenChange?.(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: ["market-named-panel", className].filter(Boolean).join(" "),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "market-named-panel-toggle",
			"aria-expanded": expanded,
			"aria-controls": id,
			onClick: toggle,
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id,
			className: "market-named-panel-content",
			hidden: !expanded,
			children
		})]
	});
}
var import_react, import_jsx_runtime;
function init_MarketNamedPanel() {
	return (init_MarketNamedPanel = __esmMin((() => {
		import_react = require_react();
		init_market_named_panel();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { init_MarketNamedPanel as n, MarketNamedPanel as t };
