import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/webDemoMarketData.ts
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
var WEB_MARKET_DEMO_LABEL, WEB_MARKET_DEMO_SOURCE, kr, kq, us, ny, markets, definitions, DEMO_INDEX_SERIES;
function init_webDemoMarketData() {
	return (init_webDemoMarketData = __esmMin((() => {
		WEB_MARKET_DEMO_LABEL = "예시 자료 · 실제 시세 아님";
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
		DEMO_INDEX_SERIES = definitions.map(([id, base], index) => ({
			id,
			provenance: "synthetic",
			values: Array.from({ length: 96 }, (_, i) => Math.round(base * (1 + (i - 95) * 7e-4 + Math.sin(i * .43 + index) * .013 + Math.cos(i * .17) * .004) * 100) / 100)
		}));
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/web-demo-market.css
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
export { init_webDemoMarketData as a, createWebDemoHeatmaps as i, DEMO_INDEX_SERIES as n, WEB_MARKET_DEMO_LABEL as r, init_web_demo_market as t };
