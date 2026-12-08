import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/referenceChangeDisplay.ts
/** Display-only: retain nonzero direction when two decimal places cannot show magnitude.
* Source numbers and provider comparison dates are never changed by this formatter.
*/
function signedReferenceChange(value, digits = 2) {
	if (!Number.isFinite(value)) return "미확인";
	const absolute = Math.abs(value), sign = value > 0 ? "+" : value < 0 ? "-" : "";
	const threshold = 10 ** -digits;
	return sign + (absolute > 0 && absolute < threshold ? `<${threshold.toFixed(digits)}` : new Intl.NumberFormat("ko-KR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(absolute));
}
/** KRW current values are integral; other pairs have two places, with honest sub-unit labels. */
function referenceCurrentValue(value, digits) {
	if (!Number.isFinite(value) || value < 0) return "미확인";
	if (value > 0 && value < 10 ** -digits) return `<${(10 ** -digits).toFixed(digits)}`;
	return new Intl.NumberFormat("ko-KR", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	}).format(value);
}
function init_referenceChangeDisplay() {
	return (init_referenceChangeDisplay = __esmMin((() => {})))();
}
//#endregion
export { referenceCurrentValue as n, signedReferenceChange as r, init_referenceChangeDisplay as t };
