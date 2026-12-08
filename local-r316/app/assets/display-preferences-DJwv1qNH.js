import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../../../../50-v7-integration-20261207/web-source/web-runtime/display-preferences.mjs
function readValue(x) {
	if (!x || Object.getPrototypeOf(x) !== Object.prototype || ![
		"original",
		"KRW",
		"USD"
	].includes(x.currency) || typeof x.privacy !== "boolean") return null;
	const keys = Object.keys(x).sort().join(",");
	if (x.version === 1 && keys === "currency,privacy,version") return {
		...x,
		version: 2,
		privacyChosen: true,
		marketBarVisible: true
	};
	if (x.version === 2 && keys === "currency,marketBarVisible,privacy,privacyChosen,version" && typeof x.marketBarVisible === "boolean" && typeof x.privacyChosen === "boolean") return { ...x };
	return null;
}
/** One existing display namespace. Reading never migrates bytes or grants privacy consent. */
function createDisplayPreferences(storage) {
	let value = fresh(), writable = !!storage, recordPresent = false;
	try {
		const raw = storage?.getItem(DISPLAY_KEY);
		if (raw === void 0) writable = false;
		else if (raw !== null) {
			const parsed = readValue(JSON.parse(raw));
			if (parsed) {
				value = parsed;
				recordPresent = true;
			} else writable = false;
		}
	} catch {
		writable = false;
	}
	if (!writable) value = {
		...value,
		privacy: true
	};
	function commit(patch) {
		if (!writable || !storage) return false;
		try {
			const raw = storage.getItem(DISPLAY_KEY);
			if (raw === null && recordPresent) return false;
			const previous = raw === null ? value : readValue(JSON.parse(raw));
			if (!previous) return false;
			const next = readValue({
				...previous,
				...patch,
				version: 2
			});
			if (!next) return false;
			const encoded = JSON.stringify(next);
			if (raw !== encoded) storage.setItem(DISPLAY_KEY, encoded);
			if (storage.getItem("stockpin-web-preview-display-v1") !== encoded) return false;
			value = next;
			recordPresent = true;
			return true;
		} catch {
			return false;
		}
	}
	return Object.freeze({
		currency: value.currency,
		privacy: value.privacy,
		privacyStartupChoiceRequired: false,
		marketBarVisible: value.marketBarVisible,
		onChange({ currency }) {
			if (![
				"original",
				"KRW",
				"USD"
			].includes(currency)) return false;
			if (currency === value.currency) return writable;
			return commit({ currency });
		},
		onStartupPrivacyChange(privacy) {
			return typeof privacy === "boolean" && commit({
				privacy,
				privacyChosen: true
			});
		},
		onMarketBarVisibilityChange(visible) {
			return typeof visible === "boolean" && commit({ marketBarVisible: visible });
		}
	});
}
var DISPLAY_KEY, fresh;
function init_display_preferences() {
	return (init_display_preferences = __esmMin((() => {
		DISPLAY_KEY = "stockpin-web-preview-display-v1";
		fresh = () => ({
			version: 2,
			currency: "KRW",
			privacy: false,
			privacyChosen: false,
			marketBarVisible: true
		});
	})))();
}
//#endregion
export { createDisplayPreferences as n, init_display_preferences as r, DISPLAY_KEY as t };
