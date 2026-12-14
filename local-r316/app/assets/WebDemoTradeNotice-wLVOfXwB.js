import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
import { n as init_BrandDisplayContext, r as useBrandDisplayMode } from "./BrandDisplayContext-BtcSheRx.js";
import { i as convertMoney, n as StockLogo, r as init_StockLogo, s as init_currencyDisplay, t as init_diary_trade_carousel } from "./diary-trade-carousel-CpGOUS7r.js";
//#region src/demo/tradeMoney.ts
/** Round half away from zero to hundredths, without binary float arithmetic. */
function demoTradeReturnPercent(raw) {
	if (!projectDemoTradeMoney(raw, "original", null)) return null;
	const buy = exactDecimal(raw.buyPrice), delta = exactDecimal(raw.sellPrice) - buy;
	const hundredths = ((delta < 0n ? -delta : delta) * 10000n + buy / 2n) / buy;
	return `${delta < 0n ? "−" : delta > 0n ? "+" : ""}${hundredths / 100n}.${String(hundredths % 100n).padStart(2, "0")}%`;
}
function exactDecimal(value) {
	if (typeof value !== "string" || !/^[-]?\d{1,24}(?:\.\d{1,12})?$/.test(value)) throw Error("invalid raw amount");
	const negative = value.startsWith("-");
	const [w, f = ""] = value.replace(/^-/, "").split(".");
	return (BigInt(w) * SCALE + BigInt(f.padEnd(12, "0"))) * (negative ? -1n : 1n);
}
/** Same fail-closed quote gate for conversion and its human-readable provenance. */
function validDemoTradeQuote(quote) {
	try {
		if (!quote || typeof quote.source !== "string" || !quote.source.trim() || quote.source.length > 500 || typeof quote.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(quote.date) || exactDecimal(quote.rate) <= 0n) return false;
		const date = Date.parse(quote.date + "T00:00:00Z");
		return Number.isFinite(date) && new Date(date).toISOString().slice(0, 10) === quote.date;
	} catch {
		return false;
	}
}
function projectDemoTradeMoney(raw, mode, quote) {
	try {
		if (!["KRW", "USD"].includes(raw.currency) || ![
			"original",
			"KRW",
			"USD"
		].includes(mode)) return null;
		const quantity = exactDecimal(raw.quantity), buy = exactDecimal(raw.buyPrice), sell = exactDecimal(raw.sellPrice), total = exactDecimal(raw.proceeds), gain = exactDecimal(raw.pnl);
		if (quantity <= 0n || buy <= 0n || sell <= 0n || total <= 0n || sell * quantity !== total * SCALE || (sell - buy) * quantity !== gain * SCALE) return null;
		if (mode !== "original" && mode !== raw.currency) {
			if (!validDemoTradeQuote(quote)) return null;
		}
	} catch {
		return null;
	}
	const get = (key) => convertMoney({
		amount: raw[key],
		currency: raw.currency
	}, mode, quote);
	const buyPrice = get("buyPrice"), sellPrice = get("sellPrice"), proceeds = get("proceeds"), pnl = get("pnl");
	return buyPrice && sellPrice && proceeds && pnl ? {
		buyPrice,
		sellPrice,
		proceeds,
		pnl
	} : null;
}
var DEMO_TRADE_RAW_MONEY, SCALE;
function init_tradeMoney() {
	return (init_tradeMoney = __esmMin((() => {
		init_currencyDisplay();
		DEMO_TRADE_RAW_MONEY = Object.freeze({
			"web-demo-trade-amber": Object.freeze({
				currency: "KRW",
				quantity: "12",
				buyPrice: "185000",
				sellPrice: "210000",
				proceeds: "2520000",
				pnl: "300000"
			}),
			"web-demo-trade-birch": Object.freeze({
				currency: "KRW",
				quantity: "40",
				buyPrice: "78000",
				sellPrice: "84000",
				proceeds: "3360000",
				pnl: "240000"
			}),
			"web-demo-trade-cedar": Object.freeze({
				currency: "USD",
				quantity: "8",
				buyPrice: "225",
				sellPrice: "218",
				proceeds: "1744",
				pnl: "-56"
			}),
			"web-demo-trade-dawn": Object.freeze({
				currency: "KRW",
				quantity: "5",
				buyPrice: "200000",
				sellPrice: "190000",
				proceeds: "950000",
				pnl: "-50000"
			}),
			"web-demo-trade-elm": Object.freeze({
				currency: "USD",
				quantity: "4",
				buyPrice: "200",
				sellPrice: "225",
				proceeds: "900",
				pnl: "100"
			})
		});
		SCALE = 10n ** 12n;
	})))();
}
//#endregion
//#region src/features/journal/WebDemoTradeNotice.css
function init_WebDemoTradeNotice() {
	return (init_WebDemoTradeNotice = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/journal/WebDemoTradeNotice.css?v=e82c595f9e9de23d8e632af0881cd8b5c6904977e85e84def817a384b0459c85";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/journal/WebDemoTradeNotice.tsx
function RecentTradeLogo({ trade }) {
	return useBrandDisplayMode() === "text-only" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockLogo, { position: {
		name: trade.instrument,
		instrumentId: trade.ticker,
		currency: trade.currency,
		market: trade.market
	} });
}
/** Fixed examples: card selection previews facts; only explicit confirmation requests a draft. */
function WebDemoTradeNotice({ onRecord, hideProfit, onHideProfitChange, currencyDisplay, accountAliases = {}, accountDefaultAliases = {} }) {
	const [localHideProfit, setLocalHideProfit] = (0, import_react.useState)(true);
	const profitHidden = hideProfit ?? localHideProfit;
	function toggleProfit() {
		const next = !profitHidden;
		if (hideProfit === void 0) setLocalHideProfit(next);
		onHideProfitChange?.(next);
	}
	const historicalFxMissing = (currencyDisplay ?? "original") === "KRW" && WEB_DEMO_TRADES.some((trade) => trade.currency === "USD");
	const presented = [...WEB_DEMO_TRADES].sort((a, b) => b.soldAt.localeCompare(a.soldAt)).map((trade) => ({
		trade,
		view: trade
	}));
	const [selecting, setSelecting] = (0, import_react.useState)(false);
	const multiButton = (0, import_react.useRef)(null);
	const focusChange = (0, import_react.useRef)(false);
	function changeMode(next) {
		focusChange.current = true;
		setSelecting(next);
	}
	const [selected, setSelected] = (0, import_react.useState)([]);
	const selectedTrades = WEB_DEMO_TRADES.filter((trade) => selected.includes(trade.id));
	function toggleSelected(id) {
		setSelected((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
	}
	const [recordPreview, setRecordPreview] = (0, import_react.useState)(null);
	const recordPending = (0, import_react.useRef)(false);
	const confirmButton = (0, import_react.useRef)(null);
	const previewTrades = recordPreview ? WEB_DEMO_TRADES.filter((trade) => recordPreview.ids.includes(trade.id)) : [];
	function requestRecord(trades, opener, multiple = false) {
		if (!trades.length) return;
		recordPending.current = false;
		setRecordPreview({
			ids: trades.map((trade) => trade.id),
			opener,
			multiple
		});
	}
	function cancelRecord() {
		const opener = recordPreview?.opener;
		setRecordPreview(null);
		if (opener?.isConnected) opener.focus({ preventScroll: true });
	}
	function confirmRecord() {
		if (!recordPreview || recordPending.current) return;
		const example = recordPreview.multiple ? webDemoTradesExample(previewTrades) : previewTrades[0] ? webDemoTradeExample(previewTrades[0]) : null;
		if (!example) return;
		recordPending.current = true;
		setRecordPreview(null);
		onRecord(example, recordPreview.opener);
	}
	(0, import_react.useEffect)(() => {
		if (recordPreview) confirmButton.current?.focus({ preventScroll: true });
	}, [recordPreview]);
	const cards = (0, import_react.useRef)([]);
	const viewport = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (!focusChange.current) return;
		focusChange.current = false;
		(selecting ? cards.current[0] : multiButton.current)?.focus();
	}, [selecting]);
	const [bounds, setBounds] = (0, import_react.useState)({
		start: true,
		end: true
	});
	function syncScroll() {
		const node = viewport.current;
		if (!node) return;
		const max = Math.max(0, node.scrollWidth - node.clientWidth);
		const start = node.scrollLeft <= 1, end = node.scrollLeft >= max - 1;
		setBounds((previous) => previous.start === start && previous.end === end ? previous : {
			start,
			end
		});
	}
	(0, import_react.useEffect)(() => {
		syncScroll();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(syncScroll);
		if (viewport.current) observer.observe(viewport.current);
		cards.current.forEach((card) => {
			if (card) observer.observe(card);
		});
		return () => observer.disconnect();
	}, []);
	function scrollToPosition(target) {
		const node = viewport.current;
		if (!node) return;
		const max = Math.max(0, node.scrollWidth - node.clientWidth);
		const current = Math.max(0, Math.min(max, node.scrollLeft));
		const next = Math.max(0, Math.min(max, target));
		if (Math.abs(next - current) <= 1) {
			syncScroll();
			return;
		}
		node.scrollBy({
			left: next - current,
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
		});
		syncScroll();
	}
	function step(direction) {
		const node = viewport.current;
		if (!node) return;
		const edge = node.getBoundingClientRect().left + node.clientLeft;
		const rects = cards.current.flatMap((card) => card ? [card.getBoundingClientRect()] : []);
		const index = Math.max(0, rects.findIndex((rect) => rect.left + rect.width > edge + 1));
		const rect = rects[index];
		const stride = rects[index + 1] ? rects[index + 1].left - rect.left : rects[index - 1] ? rect.left - rects[index - 1].left : rect?.width ?? 0;
		scrollToPosition(node.scrollLeft + direction * stride);
	}
	function move(next) {
		const node = viewport.current, card = cards.current[next];
		if (!node || !card) return;
		scrollToPosition(next === 0 ? 0 : next === WEB_DEMO_TRADES.length - 1 ? node.scrollWidth - node.clientWidth : node.scrollLeft + card.getBoundingClientRect().left - node.getBoundingClientRect().left - node.clientLeft);
		card.focus({ preventScroll: true });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "web-demo-trade-notice",
		"aria-label": "최근 거래",
		"aria-roledescription": "carousel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "web-trade-toolbar",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "web-trade-heading widget-metric-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "최근 거래" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "web-trade-privacy",
						"aria-label": profitHidden ? "거래 수량·손익 금액·수익률 표시" : "거래 수량·손익 금액·수익률 숨기기",
						"aria-description": profitHidden ? "거래 수량·손익 금액·수익률 표시" : "거래 수량·손익 금액·수익률 숨기기",
						"aria-pressed": profitHidden,
						onClick: toggleProfit,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 24 24",
							width: "18",
							height: "18",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.5",
							"aria-hidden": "true",
							children: profitHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
								"data-eye-state": "closed",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 9c2 4 5 6 9 6s7-2 9-6M5 12l-2 3m6-1-1 4m7-4 1 4m3-6 2 3" })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								"data-eye-state": "open",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "12",
									cy: "12",
									r: "3"
								})]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "web-trade-controls",
					children: [
						!selecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "web-trade-privacy",
							"aria-label": "여러 거래 선택",
							"aria-description": "여러 거래 선택",
							ref: multiButton,
							onClick: () => changeMode(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 24 24",
								width: "18",
								height: "18",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.5",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m3 6 2 2 3-4M11 6h10M3 13l2 2 3-4M11 13h10M3 20h5M11 20h10" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "이전 거래",
							disabled: bounds.start,
							onClick: () => step(-1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								"aria-hidden": "true",
								width: "22",
								height: "22",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 6l-6 6 6 6" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "다음 거래",
							disabled: bounds.end,
							onClick: () => step(1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								"aria-hidden": "true",
								width: "22",
								height: "22",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 6l6 6-6 6" })
							})
						})
					]
				})]
			}),
			historicalFxMissing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "web-trade-currency-status",
				role: "status",
				children: "거래 당시 환율 미확인 · 원통화 표시"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "web-trade-disclosures",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "매수가 대비 손익 · 수수료·세금·환차손익 제외" })
			}),
			recordPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "web-trade-confirmation",
				"aria-label": "작성 전 거래 확인",
				onKeyDown: (event) => {
					if (event.defaultPrevented || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
					if (event.key === "Escape") {
						event.preventDefault();
						event.stopPropagation();
						cancelRecord();
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"선택한 거래 ",
						previewTrades.length,
						"건으로 글을 작성할까요?"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: previewTrades.map((trade) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						trade.instrument,
						" · 매도 · ",
						trade.soldAt
					] }, trade.id)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "거래 사실을 가져오고 판단과 복기는 직접 작성합니다. 정식 저장은 하지 않습니다." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: cancelRecord,
						children: "선택으로 돌아가기"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						ref: confirmButton,
						onClick: confirmRecord,
						children: "이 거래로 작성"
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "web-trade-viewport",
				ref: (node) => {
					viewport.current = node;
				},
				onScroll: syncScroll,
				onKeyDown: (event) => {
					const focused = cards.current.findIndex((card) => card?.contains(event.target));
					if (focused < 0) return;
					const next = event.key === "ArrowLeft" ? focused - 1 : event.key === "ArrowRight" ? focused + 1 : event.key === "Home" ? 0 : event.key === "End" ? WEB_DEMO_TRADES.length - 1 : null;
					if (next !== null) {
						event.preventDefault();
						if (next >= 0 && next < WEB_DEMO_TRADES.length) move(next);
					}
				},
				children: presented.map(({ trade, view }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					ref: (node) => {
						cards.current[index] = node;
					},
					type: "button",
					className: "web-trade-card",
					"data-trade-record": trade.id,
					"aria-label": `${trade.instrument} ${trade.soldAt} ${profitHidden ? "수량 숨김" : `${trade.quantity}주`} 매도 ${selecting ? "선택" : "복기 작성"}`,
					"aria-pressed": selecting ? selected.includes(trade.id) : void 0,
					onClick: (event) => selecting ? toggleSelected(trade.id) : requestRecord([trade], event.currentTarget),
					children: [
						selecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "web-trade-selection-mark",
							"aria-hidden": "true",
							children: selected.includes(trade.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m5 12 4 4L19 6" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "web-trade-topline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "web-trade-identity",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecentTradeLogo, { trade }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: trade.instrument })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "web-trade-side",
									children: "매도"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `web-trade-result ${trade.direction}`,
									"aria-description": "매수가 대비 매도가 기준 · 수수료·세금 제외",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "실현손익" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: profitHidden ? "••••" : view.pnl }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "web-trade-percent",
										children: profitHidden ? "••••" : demoTradeReturnPercent(DEMO_TRADE_RAW_MONEY[trade.id]) ?? "—"
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "web-trade-facts",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
									dateTime: trade.soldAt,
									children: trade.soldAt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
									className: "web-trade-time-status",
									children: "시각 미제공"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: (() => {
									const alias = accountAliases[trade.accountId] ?? accountDefaultAliases[trade.accountId];
									return `${trade.account.split(" · ")[0]}${alias ? " · " + alias : ""}`;
								})() }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "web-trade-quantity",
									children: profitHidden ? "••••" : `${trade.quantity}주`
								})
							]
						})
					]
				}, trade.id))
			}),
			selecting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "web-trade-toolbar",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "web-trade-controls",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "web-trade-selection",
						onClick: () => {
							changeMode(false);
							setSelected([]);
							setRecordPreview(null);
						},
						children: "선택 취소"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "web-trade-selection",
						disabled: selectedTrades.length === 0,
						onClick: (event) => {
							requestRecord(selectedTrades, event.currentTarget, true);
						},
						children: [
							"선택한 ",
							selectedTrades.length,
							"건 작성"
						]
					})]
				})
			})
		]
	});
}
function webDemoTradeExample(trade) {
	return {
		id: trade.id,
		title: `${Number(trade.recordDate.slice(5, 7))}월 ${Number(trade.recordDate.slice(8))}일 매도 기록`,
		recordDate: trade.recordDate,
		body: `### ${trade.instrument} (${trade.ticker})\n\n- 계좌: ${trade.account}\n\n- 매수: ${trade.boughtAt} · ${trade.buyPrice}\n\n- 매도: ${trade.soldAt} · ${trade.sellPrice}\n\n- 수량: ${trade.quantity}주 · 매도금액: ${trade.proceeds}\n\n- 실현손익: ${trade.pnl} (${trade.returnPercent})\n\n수수료·세금 제외\n\n### 매수 이유\n\n처음 기대한 변화는 무엇이었나요?\n\n### 매도 판단\n\n그 기대가 달라졌나요, 미리 세운 기준에 도달했나요?\n\n### 다음 거래에서 지킬 한 가지\n\n다시 같은 상황이라면 무엇을 유지하거나 바꿀까요?\n\n웹 프리뷰 거래 예시 · 실제 체결 기록 아님\n`
	};
}
/** Web examples stay plain text: never manufacture a broker trade link. */
function webDemoTradesExample(trades) {
	if (trades.length === 0) return null;
	const recordDate = trades.reduce((latest, trade) => trade.recordDate > latest ? trade.recordDate : latest, trades[0].recordDate);
	return {
		id: `web-demo-trades:${trades.map((trade) => trade.id).join(",")}`,
		title: `${Number(recordDate.slice(5, 7))}월 ${Number(recordDate.slice(8))}일 거래 ${trades.length}건 복기`,
		recordDate,
		body: trades.map((trade) => webDemoTradeExample(trade).body).join("\n---\n\n")
	};
}
var import_react, import_jsx_runtime, WEB_DEMO_TRADES;
function init_WebDemoTradeNotice$1() {
	return (init_WebDemoTradeNotice$1 = __esmMin((() => {
		import_react = require_react();
		init_tradeMoney();
		init_StockLogo();
		init_BrandDisplayContext();
		import_jsx_runtime = require_jsx_runtime();
		init_diary_trade_carousel();
		init_WebDemoTradeNotice();
		WEB_DEMO_TRADES = Object.freeze([
			Object.freeze({
				id: "web-demo-trade-amber",
				instrument: "SK하이닉스",
				ticker: "000660",
				currency: "KRW",
				market: "KRX",
				logo: "/logos/skhynix-official.png",
				accountId: "kiwoom-1001",
				account: "키움 · ••••1001",
				quantity: "12",
				buyPrice: "185,000원",
				sellPrice: "210,000원",
				proceeds: "2,520,000원",
				pnl: "+300,000원",
				returnPercent: "+13.51%",
				direction: "gain",
				boughtAt: "2026-10-19",
				soldAt: "2026-11-02",
				recordDate: "2026-11-02",
				question: "수익을 실현한 판단, 다음에도 반복할 수 있을까요?"
			}),
			Object.freeze({
				id: "web-demo-trade-birch",
				instrument: "삼성전자",
				ticker: "005930",
				currency: "KRW",
				market: "KRX",
				logo: "/logos/samsung-official.png",
				accountId: "kiwoom-1001",
				account: "키움 · ••••1001",
				quantity: "40",
				buyPrice: "78,000원",
				sellPrice: "84,000원",
				proceeds: "3,360,000원",
				pnl: "+240,000원",
				returnPercent: "+7.69%",
				direction: "gain",
				boughtAt: "2026-10-26",
				soldAt: "2026-11-04",
				recordDate: "2026-11-04",
				question: "처음 세운 목표와 실제 매도 이유는 같았나요?"
			}),
			Object.freeze({
				id: "web-demo-trade-cedar",
				instrument: "Apple",
				ticker: "AAPL",
				currency: "USD",
				market: "US",
				logo: "/logos/apple.svg",
				accountId: "toss-1001",
				account: "토스 · ••••1001",
				quantity: "8",
				buyPrice: "225.00 USD",
				sellPrice: "218.00 USD",
				proceeds: "1,744.00 USD",
				pnl: "−56.00 USD",
				returnPercent: "−3.11%",
				direction: "loss",
				boughtAt: "2026-10-20",
				soldAt: "2026-11-05",
				recordDate: "2026-11-05",
				question: "생각이 달라진 순간과 손절의 근거를 남겨보세요."
			}),
			Object.freeze({
				id: "web-demo-trade-dawn",
				instrument: "SK하이닉스",
				ticker: "000660",
				currency: "KRW",
				market: "KRX",
				logo: "/logos/skhynix-official.png",
				accountId: "kiwoom-1001",
				account: "키움 · ••••1001",
				quantity: "5",
				buyPrice: "200,000원",
				sellPrice: "190,000원",
				proceeds: "950,000원",
				pnl: "−50,000원",
				returnPercent: "−5.00%",
				direction: "loss",
				boughtAt: "2026-10-27",
				soldAt: "2026-11-06",
				recordDate: "2026-11-06",
				question: "매도 기준을 지켰나요?"
			}),
			Object.freeze({
				id: "web-demo-trade-elm",
				instrument: "Apple",
				ticker: "AAPL",
				currency: "USD",
				market: "US",
				logo: "/logos/apple.svg",
				accountId: "toss-1001",
				account: "토스 · ••••1001",
				quantity: "4",
				buyPrice: "200.00 USD",
				sellPrice: "225.00 USD",
				proceeds: "900.00 USD",
				pnl: "+100.00 USD",
				returnPercent: "+12.50%",
				direction: "gain",
				boughtAt: "2026-10-28",
				soldAt: "2026-11-06",
				recordDate: "2026-11-06",
				question: "다음에도 유지할 판단은 무엇인가요?"
			})
		]);
	})))();
}
//#endregion
init_WebDemoTradeNotice$1();
export { WEB_DEMO_TRADES, WebDemoTradeNotice, webDemoTradeExample, webDemoTradesExample };
