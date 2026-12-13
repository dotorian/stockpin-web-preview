import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CZfz5u6y.js";
import { a as init_MarketHeatmap, i as MARKET_UNIVERSES, n as IndependentHeatmapPanels, r as init_HeatmapExplorer } from "./HeatmapExplorer-B88QXCt9.js";
//#region src/features/market/webDemoMarketData.ts
function createWebDemoHeatmaps() {
	const snapshots = {}, periodSources = {};
	const make = (market, period) => {
		const identities = market === "kospi" ? kr : market === "kosdaq" ? kq : market === "nasdaq" ? us : market === "nyse" ? ny : [...us, ...ny.slice(0, 8)];
		return {
			market,
			asOf: "2024-03-31T00:00:00Z",
			sourceLabel: WEB_MARKET_DEMO_SOURCE,
			sourceUrl: "https://local.stockpin.xyz/",
			universeSize: identities.length,
			rows: identities.map(([symbol, name, sector], i) => ({
				symbol,
				name,
				sector,
				marketCap: (BigInt(1e3 - i * 27) * 10000000000n).toString(),
				changePct: (((i * 137 + period * 113) % 1290 - 645) / 100).toFixed(2)
			}))
		};
	};
	for (const market of markets) {
		snapshots[market] = make(market, 0);
		periodSources[market] = {
			week: {
				period: "week",
				snapshot: make(market, 1)
			},
			month: {
				period: "month",
				snapshot: make(market, 2)
			},
			year: {
				period: "year",
				snapshot: make(market, 3)
			}
		};
	}
	return {
		snapshots,
		periodSources
	};
}
var WEB_MARKET_DEMO_SOURCE, kr, kq, us, ny, markets, definitions;
function init_webDemoMarketData() {
	return (init_webDemoMarketData = __esmMin((() => {
		WEB_MARKET_DEMO_SOURCE = "StockPin 예시 자료 · 실제 시세 아님";
		kr = [
			[
				"005930",
				"삼성전자",
				"반도체"
			],
			[
				"000660",
				"SK하이닉스",
				"반도체"
			],
			[
				"373220",
				"LG에너지솔루션",
				"이차전지"
			],
			[
				"207940",
				"삼성바이오로직스",
				"바이오"
			],
			[
				"005380",
				"현대차",
				"자동차"
			],
			[
				"000270",
				"기아",
				"자동차"
			],
			[
				"035420",
				"NAVER",
				"인터넷"
			],
			[
				"035720",
				"카카오",
				"인터넷"
			],
			[
				"105560",
				"KB금융",
				"금융"
			],
			[
				"055550",
				"신한지주",
				"금융"
			],
			[
				"005490",
				"POSCO홀딩스",
				"소재"
			],
			[
				"051910",
				"LG화학",
				"소재"
			],
			[
				"006400",
				"삼성SDI",
				"이차전지"
			],
			[
				"068270",
				"셀트리온",
				"바이오"
			],
			[
				"012330",
				"현대모비스",
				"자동차"
			],
			[
				"028260",
				"삼성물산",
				"산업재"
			],
			[
				"066570",
				"LG전자",
				"전자"
			],
			[
				"017670",
				"SK텔레콤",
				"통신"
			]
		];
		kq = [
			[
				"247540",
				"에코프로비엠",
				"이차전지"
			],
			[
				"086520",
				"에코프로",
				"이차전지"
			],
			[
				"196170",
				"알테오젠",
				"바이오"
			],
			[
				"068760",
				"셀트리온제약",
				"바이오"
			],
			[
				"035900",
				"JYP Ent.",
				"엔터테인먼트"
			],
			[
				"041510",
				"에스엠",
				"엔터테인먼트"
			],
			[
				"263750",
				"펄어비스",
				"게임"
			],
			[
				"293490",
				"카카오게임즈",
				"게임"
			],
			[
				"058470",
				"리노공업",
				"반도체"
			],
			[
				"042700",
				"한미반도체",
				"반도체"
			],
			[
				"214150",
				"클래시스",
				"의료기기"
			],
			[
				"145020",
				"휴젤",
				"의료기기"
			]
		];
		us = [
			[
				"AAPL",
				"Apple",
				"기술"
			],
			[
				"MSFT",
				"Microsoft",
				"기술"
			],
			[
				"NVDA",
				"NVIDIA",
				"반도체"
			],
			[
				"GOOGL",
				"Alphabet",
				"인터넷"
			],
			[
				"AMZN",
				"Amazon",
				"소비재"
			],
			[
				"META",
				"Meta",
				"인터넷"
			],
			[
				"AVGO",
				"Broadcom",
				"반도체"
			],
			[
				"TSLA",
				"Tesla",
				"자동차"
			],
			[
				"COST",
				"Costco",
				"소비재"
			],
			[
				"NFLX",
				"Netflix",
				"미디어"
			],
			[
				"AMD",
				"AMD",
				"반도체"
			],
			[
				"ADBE",
				"Adobe",
				"기술"
			],
			[
				"INTC",
				"Intel",
				"반도체"
			],
			[
				"QCOM",
				"Qualcomm",
				"반도체"
			],
			[
				"PEP",
				"PepsiCo",
				"소비재"
			],
			[
				"CSCO",
				"Cisco",
				"기술"
			]
		];
		ny = [
			[
				"BRK.B",
				"Berkshire Hathaway",
				"금융"
			],
			[
				"JPM",
				"JPMorgan Chase",
				"금융"
			],
			[
				"V",
				"Visa",
				"금융"
			],
			[
				"MA",
				"Mastercard",
				"금융"
			],
			[
				"XOM",
				"Exxon Mobil",
				"에너지"
			],
			[
				"CVX",
				"Chevron",
				"에너지"
			],
			[
				"LLY",
				"Eli Lilly",
				"헬스케어"
			],
			[
				"JNJ",
				"Johnson & Johnson",
				"헬스케어"
			],
			[
				"UNH",
				"UnitedHealth",
				"헬스케어"
			],
			[
				"WMT",
				"Walmart",
				"소비재"
			],
			[
				"KO",
				"Coca-Cola",
				"소비재"
			],
			[
				"DIS",
				"Walt Disney",
				"미디어"
			],
			[
				"CAT",
				"Caterpillar",
				"산업재"
			],
			[
				"GE",
				"GE Aerospace",
				"산업재"
			],
			[
				"ORCL",
				"Oracle",
				"기술"
			],
			[
				"CRM",
				"Salesforce",
				"기술"
			]
		];
		markets = [
			"kospi",
			"kosdaq",
			"sp500",
			"nasdaq",
			"nyse"
		];
		definitions = [
			["kospi", 2800],
			["kosdaq", 850],
			["kospi200", 370],
			["nasdaq", 17e3],
			["sp500", 5300],
			["dowjones", 39e3],
			["sox", 4900]
		];
		definitions.map(([id, base], index) => ({
			id,
			provenance: "synthetic",
			values: Array.from({ length: 96 }, (_, i) => Math.round(base * (1 + (i - 95) * 7e-4 + Math.sin(i * .43 + index) * .013 + Math.cos(i * .17) * .004) * 100) / 100)
		}));
	})))();
}
//#endregion
//#region src/features/market/web-demo-market.css
function init_web_demo_market() {
	return (init_web_demo_market = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/web-demo-market.css?v=148076bb44a8e32cf3f9e2286e95292622992d9abd3ac4f2fee4c52bd1bedbad";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/market/public-reference/public-heatmap-layout.css
function init_public_heatmap_layout() {
	return (init_public_heatmap_layout = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/public-heatmap-layout.css?v=f712b1263919cc5f8e4c37c56473c2f0dc355f25ded0c7928066be41cb5d7d87";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/market/public-reference/PublicHeatmapExplorer.tsx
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IndependentHeatmapPanels, {
				compact: true,
				marketFirst: true,
				panels,
				sources: personalSources,
				periodSources: demoPeriods,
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
var import_react, import_jsx_runtime, KEY, IDS, personalSources, demoPeriods;
function init_PublicHeatmapExplorer() {
	return (init_PublicHeatmapExplorer = __esmMin((() => {
		import_react = require_react();
		init_HeatmapExplorer();
		init_MarketHeatmap();
		init_webDemoMarketData();
		init_web_demo_market();
		init_public_heatmap_layout();
		import_jsx_runtime = require_jsx_runtime();
		KEY = "stockpin.heatmap-layout.v1";
		IDS = [
			"market-left",
			"market-right",
			...Array.from({ length: 14 }, (_, i) => `market-extra-${i + 3}`)
		];
		({snapshots: personalSources, periodSources: demoPeriods} = createWebDemoHeatmaps());
	})))();
}
//#endregion
init_PublicHeatmapExplorer();
export { PublicHeatmapExplorer, nextPublicHeatmapPanelId, readPublicHeatmapLayout, writePublicHeatmapLayout };
