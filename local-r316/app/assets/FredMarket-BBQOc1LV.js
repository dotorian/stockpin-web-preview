import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
//#region src/features/market/fred.ts
function quote(data, id, now = Date.now()) {
	if (!Object.hasOwn(sources, id)) return null;
	const key = id, rows = data[key];
	if (!Array.isArray(rows) || rows.length > 128) return null;
	const points = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set();
	for (const row of rows) {
		if (!Array.isArray(row) || row.length !== 2) return null;
		const [date, value] = row;
		if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || seen.has(date)) return null;
		const day = Date.parse(date);
		if (!Number.isFinite(day) || day > now || new Date(day).toISOString().slice(0, 10) !== date) return null;
		seen.add(date);
		if (value === ".") continue;
		if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return null;
		points.set(date, value);
	}
	const [date, previous] = [...points.keys()].sort().reverse();
	if (!date || now - Date.parse(date) >= 1296e6) return null;
	const value = points.get(date), prior = points.get(previous);
	const delta = prior === void 0 ? null : (value - prior) / prior * 100;
	if (delta !== null && !Number.isFinite(delta)) return null;
	const receipt = data.receipts?.[key], at = receipt?.at;
	const ms = typeof at === "string" ? Date.parse(at) : NaN;
	return {
		date,
		previous,
		received: receipt?.date === date && Number.isFinite(ms) && ms >= Date.parse(date) && ms <= now && new Date(ms).toISOString() === at ? new Date(ms + 324e5).toISOString().slice(0, 16).replace("T", " ") + " KST" : null,
		source: `FRED · ${sources[key]}`,
		value: value.toLocaleString("ko-KR", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}),
		change: delta === null ? null : `${delta > 0 ? "+" : ""}${delta.toFixed(2)}%`,
		delta
	};
}
function ticker(data, now = Date.now()) {
	return {
		status: "FRED 기준일 자료 · 실시간 아님",
		items: [
			["kospi", "코스피"],
			["kosdaq", "코스닥"],
			[
				"usdkrw",
				"원/달러",
				"DEXKOUS"
			],
			["dow", "다우존스"],
			["sp500", "S&P 500"],
			["nasdaq", "나스닥"],
			[
				"wti-spot",
				"WTI 현물",
				"DCOILWTICO"
			],
			["gold", "금"],
			["btc", "BTC"]
		].map(([id, label, series]) => {
			const q = series ? quote(data, series, now) : null;
			return {
				id,
				label: q ? `${label} · ${q.date}` : label,
				value: q?.value ?? null,
				percent: q?.change ?? null,
				direction: !q?.delta ? "unknown" : q.delta > 0 ? "up" : "down",
				high: null,
				low: null,
				source: q ? `${q.source} · ${q.date}${q.previous ? " · " + q.previous + " 대비" : ""}` : "앱에서 확인"
			};
		})
	};
}
var sources;
function init_fred() {
	return (init_fred = __esmMin((() => {
		sources = {
			DEXKOUS: "연준 H.10",
			DCOILWTICO: "EIA"
		};
	})))();
}
//#endregion
//#region src/features/market/fred-market.css
function init_fred_market() {
	return (init_fred_market = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/fred-market.css?v=98154912e3926ec363570bb0d479b517576f76a1d50147c60345a51a961b232c";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/market/FredMarket.tsx
function useFred(snapshot) {
	const [day, setDay] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
	(0, import_react.useEffect)(() => {
		const refresh = () => setDay((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
		const timer = window.setInterval(refresh, 36e5);
		document.addEventListener("visibilitychange", refresh);
		return () => {
			window.clearInterval(timer);
			document.removeEventListener("visibilitychange", refresh);
		};
	}, []);
	return (0, import_react.useMemo)(() => {
		const feed = {};
		for (const id of Object.keys(sources)) if (quote(snapshot, id, Date.parse(day))) feed[id] = snapshot[id];
		const count = Object.keys(feed).length;
		if (snapshot.receipts) feed.receipts = snapshot.receipts;
		return {
			feed,
			status: count === 0 ? "자료 미제공" : count === Object.keys(sources).length ? "기준일 자료" : "일부 자료 미제공"
		};
	}, [day, snapshot]);
}
function FredRows({ feed, rows, interest, title, only }) {
	const shown = only ? rows.filter((r) => interest?.ids.includes(r.id)) : rows;
	if (!shown.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "fred-rows",
		"aria-label": title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), shown.map(({ id, label }) => {
			const q = quote(feed, id === "usdkrw" ? "DEXKOUS" : id === "commodity:wti" ? "DCOILWTICO" : "");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
						q.value,
						" ",
						id === "usdkrw" ? "원" : "USD/배럴"
					] }),
					" ",
					q.change,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						q.source,
						" · ",
						q.date,
						q.previous && ` · ${q.previous} 대비`
					] })
				] }) : "앱에서 확인" }),
				interest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": `${label} 관심`,
					"aria-pressed": interest.ids.includes(id),
					onClick: () => interest.onToggle(id),
					children: interest.ids.includes(id) ? "♥" : "♡"
				})
			] }, id);
		})]
	});
}
function FredNotice({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fred-note",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				role: "status",
				children: [
					"FRED · ",
					status,
					" · 실시간 아님"
				]
			}),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "https://fred.stlouisfed.org/docs/api/terms_of_use.html",
				target: "_blank",
				rel: "noopener noreferrer",
				children: "이용약관"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "This product uses the FRED® API but is not endorsed or certified by the Federal Reserve Bank of St. Louis." })
		]
	});
}
var import_react, import_jsx_runtime;
function init_FredMarket() {
	return (init_FredMarket = __esmMin((() => {
		import_react = require_react();
		init_fred();
		init_fred_market();
		import_jsx_runtime = require_jsx_runtime();
	})))();
}
//#endregion
export { init_fred as a, useFred as i, FredRows as n, quote as o, init_FredMarket as r, ticker as s, FredNotice as t };
