import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { i as init_WebDemoMarketPanels, n as MarketRegionIndexGroups } from "./WebDemoMarketPanels-BaeYkNbX.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/public-reference/personal-index-snapshots/PersonalIndexSnapshots.tsx
/** Public distribution excludes locally retained index quotes and derived price curves. */
function PersonalIndexSnapshots({ interest, onlyInterest = false } = {}) {
	const [region, setRegion] = (0, import_react.useState)("all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "public-market-indices",
		"aria-label": "시장 지수",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "public-reference-heading-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "지수" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarketRegionIndexGroups, {
			region,
			onRegionChange: setRegion,
			interest,
			onlyInterest
		})]
	});
}
var import_react, import_jsx_runtime;
function init_PersonalIndexSnapshots() {
	return (init_PersonalIndexSnapshots = __esmMin((() => {
		import_react = require_react();
		init_WebDemoMarketPanels();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
init_PersonalIndexSnapshots();
export { PersonalIndexSnapshots };
