import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/domain/assetRefresh.ts
function readRefreshMinutes(raw) {
	return raw === "off" ? 0 : raw === "1" ? 1 : raw === "3" ? 3 : 5;
}
/** No auth, storage or broker access here. Caller supplies one bounded read. */
function startAssetRefresh(minutes, read, available, onSchedule) {
	let stopped = false;
	let failures = 0;
	let lastAttempt = "not-run";
	let timer;
	const observe = (snapshot) => {
		if (stopped) return;
		try {
			onSchedule?.(Object.freeze(snapshot));
		} catch {}
	};
	const schedule = () => {
		if (stopped) return;
		const delay = Math.min(minutes * 6e4 * 2 ** failures, 18e5);
		timer = setTimeout(() => {
			tick();
		}, delay);
		observe({
			phase: "scheduled",
			nextDelayMs: delay,
			failures,
			lastAttempt
		});
	};
	const tick = async () => {
		if (stopped) return;
		try {
			if (available() && !stopped) {
				observe({
					phase: "read-pending",
					nextDelayMs: null,
					failures,
					lastAttempt
				});
				if (stopped) return;
				const returned = await read();
				failures = returned ? 0 : Math.min(failures + 1, 4);
				lastAttempt = returned ? "read-returned-true" : "read-returned-false";
			} else lastAttempt = "guard-blocked";
		} catch {
			failures = Math.min(failures + 1, 4);
			lastAttempt = "threw";
		} finally {
			schedule();
		}
	};
	schedule();
	return () => {
		stopped = true;
		clearTimeout(timer);
	};
}
function init_assetRefresh() {
	return (init_assetRefresh = __esmMin((() => {})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/components/portfolio/format.ts
function formatDecimal(value) {
	const negative = value.startsWith("-");
	const [whole, fraction] = (negative ? value.slice(1) : value).split(".");
	const grouped = new Intl.NumberFormat("ko-KR").format(BigInt(whole));
	return `${negative && !/^-?0(?:\.0+)?$/.test(value) ? "-" : ""}${grouped}${fraction ? `.${fraction}` : ""}`;
}
function formatMoney(money, signed = false, maxFractionDigits) {
	if (!money) return "—";
	if (maxFractionDigits !== void 0) {
		const sign = money.amount.startsWith("-") ? "-" : "";
		const [whole, fraction = ""] = money.amount.replace(/^-/, "").split(".");
		const digits = Math.max(0, Math.min(12, maxFractionDigits));
		const scale = 10n ** BigInt(digits);
		const n = BigInt(whole) * scale + BigInt(fraction.slice(0, digits).padEnd(digits, "0") || "0") + (Number(fraction[digits] ?? "0") >= 5 ? 1n : 0n);
		if (n === 0n && !/^-?0(?:\.0+)?$/.test(money.amount)) return formatMoney(money, signed);
		const tail = digits ? (n % scale).toString().padStart(digits, "0").replace(/0+$/, "") : "";
		money = {
			...money,
			amount: sign + (n / scale).toString() + (tail ? "." + tail : "")
		};
	}
	const zero = /^-?0(?:\.0+)?$/.test(money.amount);
	return `${money.amount.startsWith("-") && !zero ? "-" : signed && !zero ? "+" : ""}${money.currency === "USD" ? "$" : ""}${formatDecimal(money.amount.replace(/^-/, ""))}${money.currency === "KRW" ? "원" : ""}`;
}
function localTime(value) {
	return new Intl.DateTimeFormat("ko-KR", {
		timeZone: "Asia/Seoul",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false
	}).format(new Date(value));
}
function init_format() {
	return (init_format = __esmMin((() => {})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/market-page.css
function init_market_page() {
	return (init_market_page = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-page.css?v=274010470d594204768fc05f4c223a3854ef42401efd69282657e168ee8d7e59";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/market-widgets.css
function init_market_widgets() {
	return (init_market_widgets = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-widgets.css?v=bcfa3a4ca1b2da0c55186127b0cb66e7eaa98c24c4320e8b2f2c3b28a8eff5b4";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
export { init_format as a, readRefreshMinutes as c, formatMoney as i, startAssetRefresh as l, init_market_page as n, localTime as o, formatDecimal as r, init_assetRefresh as s, init_market_widgets as t };
