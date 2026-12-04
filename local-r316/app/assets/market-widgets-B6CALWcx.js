import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../public-local-current-refresh-v1/work/src/domain/assetRefresh.ts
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
//#region ../public-local-current-refresh-v1/work/src/features/market/market-page.css
function init_market_page() {
	return (init_market_page = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-page.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/market-widgets.css
function init_market_widgets() {
	return (init_market_widgets = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/market-widgets.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
export { startAssetRefresh as a, readRefreshMinutes as i, init_market_page as n, init_assetRefresh as r, init_market_widgets as t };
