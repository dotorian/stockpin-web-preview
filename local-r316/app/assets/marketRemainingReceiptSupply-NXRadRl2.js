import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { r as readBundledPersonalHeatmapReceipts } from "./bundledPersonalHeatmap-F_N_C3cC.js";
import { r as isUTCReceivedAt } from "./publicObservationTime-C8VMPwCp.js";
import { a as observation_default, i as init_observation, n as init_read, r as readVixSnapshot } from "./read-DyeppmfR.js";
import { n as loadCnnArchive, t as init_read$1 } from "./read-DTwwZdjg.js";
import { _ as init_observations, a as readIndexHistory, c as init_krRead, d as init_read$2, f as readPersonalIndexSnapshot, g as kr_observations_default, h as init_kr_observations, l as readKrIndexSnapshot, m as sox_observation_default, o as init_soxRead, p as init_sox_observation, r as init_historyRead, s as readSoxSnapshot, v as observations_default } from "./historyRead-D0ZJlmRJ.js";
import { B as curve_release_default, C as readChinaTreasury, D as init_reader$1, L as decodeTreasuryCurve, M as init_reader, N as readKoreaTreasury, O as readJapanTreasury, R as init_curve, S as init_chinabond_government, V as init_curve_release, _ as opinet_dubai_capture_default, d as init_opinet_dubai, f as readDubaiSpot, g as init_opinet_dubai_capture, m as readWtiSnapshot, n as readDisclosureReceipts, o as init_npay_commodities, p as init_wti_snapshot, s as readNpayCommodities, t as init_receiptReader, v as init_personal_wti_observation, y as personal_wti_observation_default } from "./receiptReader-DH3_reVy.js";
import { n as loadMetricHistory, t as init_metricHistoryRead } from "./metricHistoryRead-D20cKiyP.js";
//#region ../public-local-current-refresh-v1/work/src/features/market/marketReceiptSupply.ts
/** Projection of retained inputs used by the normal web renderers. No receipt
* is created here. FX is the SAME admitted release passed to the market renderer.
* Other sources use that renderer's existing decoder and bundled input.
* Never collapse these clocks into a claimed whole-market completion timestamp.
*/
function createMarketReceiptNotice(fx) {
	const rows = [];
	const add = (id, label, receivedAt, meaning) => {
		rows.push(Object.freeze({
			id,
			label,
			receivedAt: isUTCReceivedAt(receivedAt) ? receivedAt : null,
			meaning
		}));
	};
	add("fx-daily", "ECB 참고환율 · 일별 원본", fx?.daily.observedAt, "보관 원본 수신 · 원천 기준일과 별개");
	add("fx-history", "ECB 참고환율 · 과거 원본", fx?.history?.observedAt, "보관 이력 원본 수신 · 일별 원본과 별개");
	add("vix", "Cboe VIX · 목록값", readVixSnapshot(observation_default)?.receivedAt, "일별 종가 보관 자료 수신 · 종가 산출시각 아님");
	add("cnn", "CNN 공포·탐욕 · 공개보관본", loadCnnArchive()?.receivedAt, "공개보관본 수신 · CNN 직접 수신 아님");
	for (const [id, label] of [
		["nasdaq", "나스닥"],
		["sp500", "S&P 500"],
		["dowjones", "다우존스"]
	]) add(id, `FRED ${label} · 목록값`, readPersonalIndexSnapshot(observations_default, id)?.receivedAt, "목록값 원본 수신 · 상세 이력 수신과 별개");
	add("sox", "Nasdaq SOX · 목록값", readSoxSnapshot(sox_observation_default)?.receivedAt, "공식 Last 보관 자료 수신 · Last 기준시각 아님");
	for (const [id, label] of [
		["kospi", "코스피"],
		["kosdaq", "코스닥"],
		["kospi200", "코스피 200"]
	]) add(id, `Npay ${label} · 목록값`, readKrIndexSnapshot(kr_observations_default, id)?.receivedAt, "보관 자료 수신 · 공급자 거래시각과 별개");
	return Object.freeze({
		scope: "partial",
		rows: Object.freeze(rows),
		unconnected: Object.freeze([
			"비트코인 공포·탐욕의 동적 수신 상태",
			"채권",
			"원자재",
			"히트맵",
			"공시",
			"지수·심리지표 상세 이력"
		])
	});
}
function init_marketReceiptSupply() {
	return (init_marketReceiptSupply = __esmMin((() => {
		init_observation();
		init_read();
		init_read$1();
		init_observations();
		init_kr_observations();
		init_sox_observation();
		init_read$2();
		init_krRead();
		init_soxRead();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/marketRemainingReceiptSupply.ts
/** Same normal bundled datasets/decoders. No transport, cache, owner or scheduler.
* The original eleven rows remain byte-for-byte projections of the adopted supplier.
* Invalid sources fail independently; no source date substitutes for a receipt.
*/
function createRemainingMarketReceiptNotice(fx) {
	const rows = [...createMarketReceiptNotice(fx).rows];
	const unconnected = [
		"비트코인 공포·탐욕의 동적 수신 상태",
		"채권 · 프랑스 수신시각",
		"히트맵 · 코스피 외 시장"
	];
	const add = (id, label, value, meaning) => {
		const receivedAt = isUTCReceivedAt(value) ? value : null;
		rows.push(Object.freeze({
			id,
			label,
			receivedAt,
			meaning
		}));
		if (receivedAt === null) unconnected.push(label);
	};
	const safely = (label, read) => {
		try {
			read();
		} catch {
			unconnected.push(label);
		}
	};
	safely("미국 국채 보관 원본", () => {
		const admitted = decodeTreasuryCurve(curve_release_default, (/* @__PURE__ */ new Date()).toISOString());
		for (const month of admitted.months) add(`treasury-us-${month.raw.name}`, `미국 재무부 국채 · ${month.raw.name} 원본`, month.raw.observedAt, "월별 HTTP 원본 수신 · 수익률 산출시각·전체 시장 완료 아님");
	});
	safely("한국 국채 보관 원본", () => add("treasury-kr", "한국은행 국고채 · 보관 원본", readKoreaTreasury().receivedAt, "원문 파일 수신 · 수익률 기준일·공표시각과 별개"));
	safely("일본 국채 보관 원본", () => add("treasury-jp", "일본 재무성 국채 · 보관 원본", readJapanTreasury().receivedAt, "원문 파일 수신 · 수익률 기준일과 별개"));
	safely("중국 국채 보관 원본", () => add("treasury-cn", "CCDC 중국 국채 · 직접 HTML 보관 원본", readChinaTreasury().receivedAt, "정부국채 HTML 원문 응답 완료 수신 · 금리 기준일·공표시각·전체 시장 완료 아님"));
	add("commodity-wti-spot", "FRED WTI 현물 · 보관 원본", readWtiSnapshot(personal_wti_observation_default)?.receivedAt, "현물 일별 원본 수신 · 선물 시세·가격 기준시각과 별개");
	add("commodity-dubai-spot", "Opinet 두바이 현물 추정가격 · 보관 원본", readDubaiSpot(opinet_dubai_capture_default)?.receivedAt, "추정가격 원본 수신 · 가격 기준일·공표시각과 별개");
	safely("Npay 원자재 시세·상세 이력", () => {
		for (const item of readNpayCommodities()) {
			add(`${item.id}:quote`, `Npay ${item.label} · 목록값`, item.quote?.receivedAt, "근월 선물 시세 원문 수신 · 공급자 현지 거래시각 아님");
			add(`${item.id}:history`, `Npay ${item.label} · 상세 이력`, item.historyReceivedAt, "별도 일별 이력 원문 수신 · 목록 시세 수신과 별개");
		}
	});
	for (const [id, label] of [
		["nasdaq", "나스닥"],
		["sp500", "S&P 500"],
		["dowjones", "다우존스"],
		["sox", "SOX"],
		["kospi", "코스피"],
		["kosdaq", "코스닥"],
		["kospi200", "코스피 200"]
	]) safely(`${label} 상세 이력`, () => add(`index-history-${id}`, `${label} · 상세 이력 보관본`, readIndexHistory(id)?.receivedAt, "상세 이력 보관 수신 기록 · 목록값 수신·시장 기준일과 별개"));
	for (const [id, label] of [
		["cnn", "CNN 공개보관본"],
		["vix", "Cboe VIX"],
		["bitcoin", "Alternative.me 비트코인"]
	]) safely(`${label} 상세 이력`, () => add(`metric-history-${id}`, `${label} · 상세 이력`, loadMetricHistory(id)?.receivedAt, "고정 상세 이력 원본 수신 · 현재값·동적 수신 상태와 별개"));
	safely("코스피 히트맵 보관 수신 기록", () => {
		const receipt = readBundledPersonalHeatmapReceipts();
		add("heatmap-kospi-first", "Npay 코스피 히트맵 · 최초 페이지 수신", receipt?.firstReceivedAt, "보관 페이지 수신 구간 시작 · 종목 동시관측·KRX 구성 검증 아님");
		add("heatmap-kospi-last", "Npay 코스피 히트맵 · 마지막 페이지 수신", receipt?.lastReceivedAt, "보관 페이지 수신 구간 끝 · 나머지 시장 수신·전체 시장 완료 아님");
	});
	for (const receipt of readDisclosureReceipts()) add(`disclosure-${receipt.receiptNo}`, `DART ${receipt.company} · ${receipt.title} · ${receipt.receiptNo}`, receipt.receivedAt, "선택 공시 원문 HTTP 응답 완료 수신 · 13건 중 직접 수신 10건/미확인 3건 · 확인 배치 종료·접수일·원천 발표시각·전체 조회 완료 아님");
	return Object.freeze({
		scope: "partial",
		rows: Object.freeze(rows),
		unconnected: Object.freeze(unconnected)
	});
}
function init_marketRemainingReceiptSupply() {
	return (init_marketRemainingReceiptSupply = __esmMin((() => {
		init_marketReceiptSupply();
		init_curve_release();
		init_curve();
		init_reader();
		init_reader$1();
		init_chinabond_government();
		init_personal_wti_observation();
		init_opinet_dubai_capture();
		init_wti_snapshot();
		init_opinet_dubai();
		init_npay_commodities();
		init_historyRead();
		init_metricHistoryRead();
		init_receiptReader();
	})))();
}
//#endregion
init_marketRemainingReceiptSupply();
export { createRemainingMarketReceiptNotice };
