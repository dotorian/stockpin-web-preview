import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
//#region src/features/market/BitcoinReceiptNotice.tsx
function receiptTime(raw) {
	const stamp = Date.parse(raw);
	return Number.isFinite(stamp) ? new Intl.DateTimeFormat("ko-KR", {
		dateStyle: "medium",
		timeStyle: "medium",
		hourCycle: "h23",
		timeZone: "Asia/Seoul"
	}).format(stamp) + " KST" : "시각 미확인";
}
/** Mounted by the NORMAL journal's existing marketDataNotice slot. The passive
* subscription still reads retained history if the market Gauge is unmounted.
* No hidden Gauge mount and no action capable of starting a request exists here.
*/
function BitcoinReceiptNotice({ projection }) {
	const view = (0, import_react.useSyncExternalStore)(projection.subscribe, projection.getSnapshot, projection.getSnapshot);
	const current = view.current, success = view.lastSuccess;
	const lastError = (current ?? view.lastObserved)?.error ?? null;
	const currentReceipt = !!(success && current?.phase === "ready" && !current.error && current.release && current.receivedAt[0] === success.latestReceivedAt && current.receivedAt[1] === success.historyReceivedAt);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bitcoin-receipt-notice",
		"aria-label": "비트코인 심리 수신 안내",
		"data-receipt-phase": current?.phase ?? "unavailable",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "비트코인 심리 · Alternative.me 수신 안내" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				children: [current ? phaseLabel[current.phase] : "수신 소유자 미연결 · 현재 확인하지 않음", !current && view.lastObserved ? ` · 마지막 관측 단계: ${phaseLabel[view.lastObserved.phase]}` : ""]
			}),
			lastError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				current?.phase === "error" ? "갱신 실패" : "마지막 관측 오류",
				": ",
				lastError,
				success ? " · 이전 성공 수신 유지" : ""
			] }),
			success ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				currentReceipt ? "마지막 성공 수신" : "과거 성공 수신 · 현재 수신 완료를 의미하지 않음",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"현재 지표 응답 수신: ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
					dateTime: success.latestReceivedAt,
					children: receiptTime(success.latestReceivedAt)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"이력 응답 수신: ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
					dateTime: success.historyReceivedAt,
					children: receiptTime(success.historyReceivedAt)
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "확정 수신시각 없음 · 이 화면에서 수신시각을 만들지 않습니다." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "비트코인 일별 심리지표이며 실시간 가격이 아닙니다. 전체 시장의 수신 완료를 뜻하지 않습니다. 시장 화면에서 기존 수신 소유자가 확인한 결과만 표시합니다." })
		]
	});
}
var import_react, import_jsx_runtime, phaseLabel;
function init_BitcoinReceiptNotice() {
	return (init_BitcoinReceiptNotice = __esmMin((() => {
		import_react = require_react();
		import_jsx_runtime = require_jsx_runtime();
		phaseLabel = {
			idle: "수신 대기",
			refreshing: "수신 확인 중",
			ready: "소유자 수신 확인됨",
			error: "갱신 실패",
			hidden: "확인 일시중지 · 시장 화면 비활성",
			disposed: "수신 소유자 종료"
		};
	})))();
}
//#endregion
init_BitcoinReceiptNotice();
export { BitcoinReceiptNotice };
