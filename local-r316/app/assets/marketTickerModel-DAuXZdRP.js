import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { r as signedReferenceChange } from "./referenceChangeDisplay-BNb_trSV.js";
import { c as decodePublicReferenceRelease, d as projectPublicReference, l as init_contract } from "./contract-CUTB0Ukg.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/marketTickerModel.ts
function referenceTicker(input) {
	try {
		const r = decodePublicReferenceRelease(input), p = projectPublicReference(r, "usdkrw", "7d");
		if (p.value === null || !Number.isFinite(p.value)) return {
			items: [],
			status: "시장 데이터 이용 불가"
		};
		const labels = [
			"코스피",
			"코스닥",
			"원/달러",
			"다우존스",
			"S&P 500",
			"나스닥",
			"WTI",
			"금",
			"BTC"
		];
		const source = `ECB 보관 참고율 · 기준 ${r.daily.observations.at(-1).date} · 자동 갱신 없음 · 장중 고가·저가 미제공`;
		return {
			status: "보관 참고환율 · 기타 시세 미공급",
			items: labels.map((label, i) => ({
				id: String(i),
				label: i === 2 ? `${label} · ECB ${r.daily.observations.at(-1).date}` : label,
				value: i === 2 ? new Intl.NumberFormat("ko-KR", {
					minimumFractionDigits: 2,
					maximumFractionDigits: 2
				}).format(p.value) : null,
				percent: i === 2 && p.percent !== null && Number.isFinite(p.percent) ? signedReferenceChange(p.percent) + "%" : null,
				direction: i === 2 && p.percent !== null ? p.percent >= 0 ? "up" : "down" : "unknown",
				high: null,
				low: null,
				source: i === 2 ? source : "시세 미공급 · 실시간 시세 아님"
			}))
		};
	} catch {
		return {
			items: [],
			status: "시장 데이터 이용 불가"
		};
	}
}
function init_marketTickerModel() {
	return (init_marketTickerModel = __esmMin((() => {
		init_contract();
	})))();
}
//#endregion
init_marketTickerModel();
export { referenceTicker };
