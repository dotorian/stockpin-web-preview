import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
import { n as init_MarketNamedPanel, t as MarketNamedPanel } from "./MarketNamedPanel-LBfa0z6l.js";
import { n as loadBundledPersonalHeatmap } from "./bundledPersonalHeatmap-btJdOt-T.js";
import { a as init_MarketHeatmap, i as MARKET_UNIVERSES, n as IndependentHeatmapPanels, r as init_HeatmapExplorer } from "./HeatmapExplorer-3OGrsaTS.js";
//#region ../immediate-web-fixes-goal-v1/source/src/features/market/public-reference/personal-heatmap-snapshots/PersonalHeatmapInformation.tsx
function PersonalHeatmapInformation() {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)(MarketNamedPanel, {
		className: "market-heatmap-help",
		title: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(import_jsx_runtime$1.Fragment, { children: "코스피 자료 안내" }),
		children: [/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "공개용 종목자료는 아직 연결하지 않았습니다. 자료가 확인되지 않은 시장·기간은 미연결로 표시합니다." }), /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "비공개 검토용 보관 자료는 이 실행본에 포함하지 않습니다. 조회·인증·실계좌 연결은 시작하지 않습니다." })]
	});
}
var import_jsx_runtime$1;
function init_PersonalHeatmapInformation() {
	return (init_PersonalHeatmapInformation = __esmMin((() => {
		init_MarketNamedPanel();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../immediate-web-fixes-goal-v1/source/src/features/market/public-reference/public-heatmap-layout.css
function init_public_heatmap_layout() {
	return (init_public_heatmap_layout = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/public-heatmap-layout.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../immediate-web-fixes-goal-v1/source/src/features/market/public-reference/PublicHeatmapExplorer.tsx
function validIds(value) {
	return Array.isArray(value) && value.length <= IDS.length && new Set(value).size === value.length && value.every((id) => typeof id === "string" && IDS.includes(id));
}
function nextPublicHeatmapPanelId(ids) {
	return IDS.find((id) => !ids.includes(id)) ?? null;
}
function readPublicHeatmapLayout(storage) {
	let raw = null;
	const fallback = () => ({
		raw,
		ids: IDS.slice(0, 1),
		writable: false
	});
	try {
		if (!storage) return fallback();
		raw = storage.getItem(KEY);
		if (raw === null) return {
			raw,
			ids: IDS.slice(0, 1),
			writable: true
		};
		if (raw.length > 4096) return fallback();
		const v = JSON.parse(raw);
		if (!v || typeof v !== "object" || Array.isArray(v) || Object.keys(v).sort().join(",") !== "ids,version") return fallback();
		const record = v;
		return record.version === 1 && validIds(record.ids) ? {
			raw,
			ids: [...record.ids],
			writable: true
		} : fallback();
	} catch {
		return fallback();
	}
}
function writePublicHeatmapLayout(storage, previous, ids) {
	try {
		if (!storage || !previous.writable || !validIds(ids) || storage.getItem(KEY) !== previous.raw) return { ok: false };
		const copy = [...ids], raw = JSON.stringify({
			version: 1,
			ids: copy
		});
		storage.setItem(KEY, raw);
		if (storage.getItem(KEY) !== raw) return { ok: false };
		return {
			ok: true,
			read: {
				raw,
				ids: copy,
				writable: true
			}
		};
	} catch {
		return { ok: false };
	}
}
function browserStorage() {
	try {
		return typeof window === "undefined" ? void 0 : window.localStorage;
	} catch {
		return;
	}
}
/** Only panel identities are stored here. Market/period/zoom retain their existing owner and key. */
function PublicHeatmapExplorer() {
	const [storage] = (0, import_react.useState)(browserStorage), [state, setState] = (0, import_react.useState)(() => {
		const read = readPublicHeatmapLayout(storage);
		return {
			read,
			error: !read.writable
		};
	});
	const live = (0, import_react.useRef)(state), root = (0, import_react.useRef)(null), addButton = (0, import_react.useRef)(null), pendingFocus = (0, import_react.useRef)(null);
	live.current = state;
	(0, import_react.useLayoutEffect)(() => {
		const id = pendingFocus.current;
		if (id === null) return;
		pendingFocus.current = null;
		(id === "add" ? addButton.current : root.current?.querySelector(`[data-heatmap-panel="${id}"] button[role="combobox"]`))?.focus();
	}, [state]);
	function commit(ids) {
		const result = writePublicHeatmapLayout(storage, live.current.read, ids), next = {
			read: result.read ?? {
				...live.current.read,
				ids: [...ids]
			},
			error: !result.ok
		};
		live.current = next;
		setState(next);
	}
	function add() {
		const id = nextPublicHeatmapPanelId(live.current.read.ids);
		if (id === null) return;
		pendingFocus.current = id;
		commit([...live.current.read.ids, id]);
	}
	function close(id) {
		pendingFocus.current = "add";
		commit(live.current.read.ids.filter((value) => value !== id));
	}
	const panels = state.read.ids.map((id) => ({
		id,
		label: `지도 ${IDS.indexOf(id) + 1}`,
		available: MARKET_UNIVERSES,
		...id === "market-left" ? { initialMarket: "kospi" } : id === "market-right" ? { initialMarket: "sp500" } : {}
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-heatmap-layout",
		ref: root,
		children: [
			state.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				children: "지도 구성의 저장 여부를 확인하지 못했습니다. 선택은 현재 화면에 유지됩니다. 저장된 원문을 자동으로 초기화하지 않습니다."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "hosted-market-entry",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/local/heatmap/",
					target: "_blank",
					rel: "noopener noreferrer",
					children: "공급자 히트맵 보기 ↗"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " · 미국 주식 · TradingView 지연 시세 · 새 창" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentHeatmapPanels, {
				marketFirst: true,
				panels,
				sources: personalSources,
				personalInformation: { kospi: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonalHeatmapInformation, {}) },
				panelActions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: addButton,
					className: "market-heatmap-add",
					type: "button",
					"aria-label": "지도 추가",
					"aria-description": "최대 16개 · 닫은 지도의 개별 설정은 보존됩니다",
					disabled: nextPublicHeatmapPanelId(state.read.ids) === null,
					onClick: add,
					children: "＋ 지도 추가"
				}),
				onClosePanel: close
			}),
			!panels.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "market-empty",
				children: "열린 지도가 없습니다. 지도 추가로 다시 열 수 있습니다."
			})
		]
	});
}
var import_react, import_jsx_runtime, KEY, IDS, personalSources;
function init_PublicHeatmapExplorer() {
	return (init_PublicHeatmapExplorer = __esmMin((() => {
		import_react = require_react();
		init_HeatmapExplorer();
		init_MarketHeatmap();
		init_PersonalHeatmapInformation();
		init_public_heatmap_layout();
		import_jsx_runtime = require_jsx_runtime();
		KEY = "stockpin.heatmap-layout.v1";
		IDS = [
			"market-left",
			"market-right",
			...Array.from({ length: 14 }, (_, i) => `market-extra-${i + 3}`)
		];
		personalSources = loadBundledPersonalHeatmap();
	})))();
}
//#endregion
init_PublicHeatmapExplorer();
export { PublicHeatmapExplorer };
