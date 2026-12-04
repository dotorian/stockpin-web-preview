import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-Dcn04_8h.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/market/MarketReceiptNoticePanel.tsx
/** 짧은 기본 요약에서도 현재 문제와 과거 정상 시각을 혼동하지 않게 한다. */
function receiptIssueText(row) {
	return row.issue === "refresh-failed" ? row.receivedAt ? "갱신 실패 · 이전 수신" : "갱신 실패 · 정상 수신 기록 없음" : row.issue === "owner-detached" ? "화면 미연결 · 과거 수신" : row.issue === "unverified-receipt" ? "현재 수신 확인 불가" : null;
}
/** Passive notice for WorkspaceRecords' existing marketDataNotice slot. */
function MarketReceivedNotice({ model }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const remainderId = (0, import_react.useId)();
	const renderRows = (rows, withMeaning) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: rows.map((row) => {
		const issue = receiptIssueText(row);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			row.label,
			": ",
			row.receivedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("time", {
				dateTime: row.receivedAt,
				children: [receiptFormat.format(new Date(row.receivedAt)), " KST"]
			}) : "확인할 수 없음",
			!withMeaning && issue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				role: "status",
				children: issue
			})] }),
			withMeaning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", row.meaning] })
		] }, row.id);
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-label": "시장 자료 마지막 수신",
		"data-market-receipt-scope": model.scope,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "시장 자료 마지막 수신" }), " · 출처별 확인 · 보관 자료"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["전체 시장의 최신 수신 완료가 아닙니다.", model.unconnected.length > 0 ? " 일부 출처의 수신 기록은 미연결로 확인할 수 없습니다." : model.rows.length > 0 ? " 제공된 출처의 수신 기록을 표시합니다." : ""] }),
			model.rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "확인 가능한 수신 기록이 없습니다." }),
			!expanded && model.rows.length > 0 && renderRows(model.rows.slice(0, 3), false),
			model.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "text-button",
				"aria-expanded": expanded,
				"aria-controls": remainderId,
				onClick: () => setExpanded((value) => !value),
				children: [
					"수신 정보 자세히 ",
					expanded ? "접기" : "보기",
					" · ",
					model.rows.length,
					"건"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: remainderId,
				hidden: model.rows.length > 0 && !expanded,
				children: [
					model.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "아래 시각은 보존된 자료의 수신 기록이며, 전체 시장의 수신 완료 시각이 아닙니다. 원천 기준일·화면을 연 시각과 다릅니다." }),
					model.rows.length > 0 && renderRows(model.rows, true),
					model.unconnected.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"이 안내에 수신 기록 미연결: ",
						model.unconnected.join(" · "),
						". 각 자료의 기존 출처 안내를 확인해 주세요. 미연결은 자료 자체가 없다는 뜻이 아닙니다."
					] })
				]
			})
		]
	});
}
var import_react, import_jsx_runtime, receiptFormat;
function init_MarketReceiptNoticePanel() {
	return (init_MarketReceiptNoticePanel = __esmMin((() => {
		import_react = require_react();
		import_jsx_runtime = require_jsx_runtime();
		receiptFormat = new Intl.DateTimeFormat("ko-KR", {
			timeZone: "Asia/Seoul",
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false
		});
	})))();
}
//#endregion
init_MarketReceiptNoticePanel();
export { MarketReceivedNotice };
