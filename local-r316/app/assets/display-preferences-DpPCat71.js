import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/web-runtime/display-preferences.mjs
function createDisplayPreferences(storage) {
	let value = {
		version: 1,
		currency: "KRW",
		privacy: true
	}, writable = true, hasChoice = false;
	const valid = (x) => x && Object.getPrototypeOf(x) === Object.prototype && Object.keys(x).sort().join(",") === "currency,privacy,version" && x.version === 1 && [
		"original",
		"KRW",
		"USD"
	].includes(x.currency) && typeof x.privacy === "boolean";
	try {
		const raw = storage?.getItem(DISPLAY_KEY);
		if (raw !== null && raw !== void 0) {
			const parsed = JSON.parse(raw);
			if (valid(parsed)) {
				value = parsed;
				hasChoice = true;
			} else writable = false;
		}
	} catch {
		writable = false;
	}
	function commit(next) {
		if (!writable || !valid(next) || !storage) return false;
		try {
			const raw = storage.getItem(DISPLAY_KEY);
			if (raw !== null && !valid(JSON.parse(raw))) return false;
			const encoded = JSON.stringify(next);
			if (raw !== encoded) storage.setItem(DISPLAY_KEY, encoded);
			if (storage.getItem("stockpin-web-preview-display-v1") !== encoded) return false;
			value = next;
			hasChoice = true;
			return true;
		} catch {
			return false;
		}
	}
	return Object.freeze({
		currency: value.currency,
		privacy: value.privacy,
		privacyStartupChoiceRequired: !hasChoice,
		onChange({ currency }) {
			if (![
				"original",
				"KRW",
				"USD"
			].includes(currency)) return false;
			if (!hasChoice) {
				value = {
					...value,
					currency
				};
				return writable;
			}
			try {
				const raw = storage?.getItem(DISPLAY_KEY);
				const saved = raw === null ? value : JSON.parse(raw);
				if (!valid(saved)) return false;
				return commit({
					version: 1,
					currency,
					privacy: saved.privacy
				});
			} catch {
				return false;
			}
		},
		onStartupPrivacyChange(privacy) {
			return typeof privacy === "boolean" && commit({
				version: 1,
				currency: value.currency,
				privacy
			});
		}
	});
}
var DISPLAY_KEY;
function init_display_preferences() {
	return (init_display_preferences = __esmMin((() => {
		DISPLAY_KEY = "stockpin-web-preview-display-v1";
	})))();
}
//#endregion
export { createDisplayPreferences as n, init_display_preferences as r, DISPLAY_KEY as t };
