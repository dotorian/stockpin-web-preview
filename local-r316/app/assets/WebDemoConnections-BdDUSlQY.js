import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-DKEZLNu-.js";
import { C as init_pencil, S as Pencil, T as init_circle_check, a as init_connections_catalog, b as Plus, c as init_ProviderGrid, i as init_catalogueLogos, n as keepWebDemoTabInside, o as unsupportedConnectionGroups, r as catalogueLogos, s as ProviderGrid, v as Unlink, w as CircleCheck, x as init_plus, y as init_unlink } from "./webDemoFocus-BkHCwhI6.js";
import { o as AppIcon, u as init_AppIcon } from "./tooltip-layout-Dew1En4j.js";
import { n as init_refresh_cw, t as RefreshCw } from "./refresh-cw-FFIPTwfU.js";
import { a as X, n as init_WidgetMetricHelp, o as init_x, t as WidgetMetricHelp } from "./WidgetMetricHelp-_QP_D_4g.js";
import { n as init_BrandDisplayContext, r as useBrandDisplayMode } from "./BrandDisplayContext-BtcSheRx.js";
import { l as init_surfaces, n as DetailModal, t as ConfirmationModal } from "./surfaces-Cwt3haRL.js";
import { n as publicAssetPath } from "./publicAssetPath-BpeptkaP.js";
import { c as init_WebDemoConnectionsState, d as webDemoCountdown, i as createWebDemoConnectionsState, l as startWebDemoClock, n as WEB_DEMO_CONNECTIONS_NOW, o as demoAccounts, r as createDemoAliasStore, s as demoProviderName, u as webDemoConnectionsReducer } from "./WebDemoConnectionsState-Cl86mJAf.js";
//#region src/features/connections/WebDemoConnections.css
function init_WebDemoConnections() {
	return (init_WebDemoConnections = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/connections/WebDemoConnections.css?v=dcb171853eccf33acc554f57e3148400108feec0f51c0d4697538af98a20cb70";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/connections/WebConnectionPreparation.tsx
/** Web-only visual preparation. No credentials, authentication, persistence or provider work. */
function WebConnectionPreparation({ attempt, onReady }) {
	const ready = (0, import_react$1.useRef)(onReady);
	ready.current = onReady;
	(0, import_react$1.useEffect)(() => {
		const timer = setTimeout(() => ready.current(attempt), 650);
		return () => clearTimeout(timer);
	}, [attempt]);
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsxs)("section", {
		className: "connection-preparation",
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("strong", { children: "연결 준비 중" }),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
				className: "connection-preparation-line",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("p", { children: "동의를 확인했습니다. 계좌 선택 화면을 준비하고 있습니다." }),
			/* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("small", { children: "가상 화면 전환이며 실제 인증·조회는 하지 않습니다." })
		]
	});
}
var import_react$1, import_jsx_runtime$1;
function init_WebConnectionPreparation() {
	return (init_WebConnectionPreparation = __esmMin((() => {
		import_react$1 = require_react();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region src/features/connections/connections-hub.css
function init_connections_hub() {
	return (init_connections_hub = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/connections/connections-hub.css?v=544ed2479716ceda8c06c05acc9a0ef312c0ec297d2accfdb4506dfaa3a6e4d5";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region src/features/connections/WebDemoConnections.tsx
function connectionPurposeLabel(accounts, selected, aliases, defaults) {
	const chosen = accounts.filter((a) => selected.includes(a.id));
	return chosen.map((a) => {
		const label = aliases[a.id] ?? defaults[a.id] ?? "";
		return chosen.length > 1 ? `${label ? label + " " : ""}(${a.maskedLabel})` : label;
	}).filter(Boolean).join(" / ");
}
function WebConnectionCredentialPreview({ provider }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "connection-credential-preview",
		"aria-label": "키 입력 화면 미리보기",
		children: [[provider === "toss" ? "Client ID" : "App Key", provider === "toss" ? "Client Secret" : "Secret Key"].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "connection-demo-key-input",
			type: "text",
			value: `예시 ${label}`,
			readOnly: true,
			disabled: true,
			autoComplete: "off",
			placeholder: "예시 입력 화면 · 실제 키 입력 불가"
		})] }, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "웹에서는 실제 키를 입력받지 않습니다. 가상 입력 연출입니다." })]
	});
}
/** Web-only in-memory connections; never an authentication or native IO owner. */
function WebDemoConnections({ refreshMinutes = 0, onAccountAliasesChange, accountDefaultAliases = {}, store, brandDisplayMode }) {
	const contextBrandDisplayMode = useBrandDisplayMode();
	const effectiveBrandDisplayMode = brandDisplayMode ?? contextBrandDisplayMode;
	const [localAliasStore] = (0, import_react.useState)(() => {
		try {
			return createDemoAliasStore(typeof window === "undefined" ? null : window.localStorage);
		} catch {
			return createDemoAliasStore(null);
		}
	});
	const aliasStore = store?.aliasStore ?? localAliasStore;
	const aliasFailureNotice = "별명 저장을 확인하지 못했습니다. 입력한 별명을 따로 보관한 뒤 페이지를 새로고침해 저장소를 다시 확인하세요.";
	const [storageNotice, setStorageNotice] = (0, import_react.useState)(() => aliasStore.writable ? "" : aliasFailureNotice);
	const [localState, localDispatch] = (0, import_react.useReducer)(webDemoConnectionsReducer, void 0, () => ({
		...createWebDemoConnectionsState(),
		aliases: aliasStore.aliases
	}));
	const state = (0, import_react.useSyncExternalStore)(store?.subscribe ?? noConnectionSubscription, store?.getSnapshot ?? (() => localState), store?.getSnapshot ?? (() => localState));
	const dispatch = store?.dispatch ?? localDispatch;
	const [clock, setClock] = (0, import_react.useState)(null);
	const nextCheckLabel = clock?.minutes === refreshMinutes ? clock.label : refreshMinutes ? `다음 갱신 ${webDemoCountdown(refreshMinutes * 6e4, 0)}` : "자동 갱신 꺼짐";
	(0, import_react.useEffect)(() => {
		return startWebDemoClock(refreshMinutes, {
			now: () => Date.now(),
			available: () => document.visibilityState === "visible" && navigator.onLine,
			subscribe: (changed) => {
				document.addEventListener("visibilitychange", changed);
				const events = ["online", "offline"];
				events.forEach((event) => window.addEventListener(event, changed));
				return () => {
					document.removeEventListener("visibilitychange", changed);
					events.forEach((event) => window.removeEventListener(event, changed));
				};
			},
			everySecond: (tick) => {
				const id = window.setInterval(tick, 1e3);
				return () => window.clearInterval(id);
			}
		}, (label) => setClock({
			minutes: refreshMinutes,
			label
		}), (now) => dispatch({
			type: "scheduled-check",
			now
		}));
	}, [refreshMinutes]);
	const dialog = (0, import_react.useRef)(null);
	const modalHeading = (0, import_react.useRef)(null);
	const gridHeading = (0, import_react.useRef)(null);
	const opener = (0, import_react.useRef)(null);
	const titleId = (0, import_react.useId)();
	const aliasComposing = (0, import_react.useRef)(false);
	const [preparingAttempt, setPreparingAttempt] = (0, import_react.useState)(null);
	const preparationSerial = (0, import_react.useRef)(0);
	const preparationOwner = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => () => {
		preparationOwner.current = null;
		preparationSerial.current++;
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const owner = preparationOwner.current;
		if (owner && (owner.store !== store || owner.provider !== state.provider || state.view !== "consent" || !state.consent)) {
			preparationOwner.current = null;
			preparationSerial.current++;
			setPreparingAttempt(null);
		}
	}, [
		store,
		state.provider,
		state.view,
		state.consent
	]);
	const finishPreparation = (attempt) => {
		const owner = preparationOwner.current;
		if (!owner || owner.attempt !== attempt) return;
		preparationOwner.current = null;
		setPreparingAttempt(null);
		const current = store?.getSnapshot() ?? state;
		if (owner.store !== store || owner.provider !== current.provider || current.view !== "consent" || !current.consent) return;
		dispatch({ type: "continue" });
	};
	(0, import_react.useLayoutEffect)(() => {
		aliasComposing.current = false;
	}, [
		state.activeId,
		state.view,
		state.aliasAccountId
	]);
	const active = state.connections.find((c) => c.id === state.activeId);
	const aliasAccount = state.view === "alias" ? demoAccounts(state.provider).find((a) => a.id === state.aliasAccountId) : void 0;
	const selectingExistingAccounts = state.view === "accounts" && state.activeId !== null;
	const opened = state.view !== "grid";
	const open = (action) => {
		opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		setStorageNotice("");
		dispatch(action);
	};
	(0, import_react.useLayoutEffect)(() => {
		const node = dialog.current;
		if (opened) {
			if (node && !node.open) node.showModal();
			modalHeading.current?.focus();
		} else if (node?.open) {
			node.close();
			if (opener.current?.isConnected) opener.current.focus();
			else gridHeading.current?.focus();
		}
	}, [opened, state.view]);
	const act = (action) => {
		if (state.view === "alias" && aliasComposing.current) return;
		if (action.type === "continue" && state.view === "consent") {
			if (!state.consent || preparationOwner.current) return;
			const attempt = ++preparationSerial.current;
			preparationOwner.current = {
				attempt,
				provider: state.provider,
				store
			};
			setPreparingAttempt(attempt);
			return;
		}
		if (preparationOwner.current) {
			preparationOwner.current = null;
			preparationSerial.current++;
			setPreparingAttempt(null);
		}
		modalHeading.current?.focus();
		if ([
			"close",
			"confirm-disconnect",
			"edit-accounts",
			"edit-alias"
		].includes(action.type) || action.type === "save" && state.view === "accounts") setStorageNotice("");
		if (action.type === "save" && state.view === "alias") {
			const next = webDemoConnectionsReducer(state, action);
			if (next !== state) {
				if (!aliasStore.save(next.aliases)) {
					setStorageNotice("별명을 저장하지 못했습니다. 입력은 이 화면에 유지되며 기존 이름은 바뀌지 않습니다. 입력한 별명을 따로 보관한 뒤 페이지를 새로고침해 저장소를 다시 확인하세요.");
					return;
				}
				onAccountAliasesChange?.({ ...next.aliases });
				setStorageNotice("별명을 이 브라우저에 저장했습니다.");
			}
		}
		dispatch(action);
	};
	const items = state.connections.map((c) => ({
		id: c.id,
		provider: c.provider,
		environment: c.environment,
		state: c.queryState === "failed" ? "error" : "connected",
		queryState: c.queryState,
		authenticationRequired: c.failureKind === "auth-expired",
		connectionEstablished: c.failureKind !== "auth-expired",
		lastSuccessAt: c.queryState === "never" || c.queryState === "failed" ? null : WEB_DEMO_CONNECTIONS_NOW,
		maskedAccounts: demoAccounts(c.provider).filter((a) => c.selectedAccountIds.includes(a.id)).map((a) => a.maskedLabel),
		onDetails: () => open({
			type: "open",
			id: c.id
		})
	}));
	const title = state.view === "picker" ? "연결 추가" : state.view === "consent" ? `${demoProviderName(state.provider)} 연결` : state.view === "accounts" ? "계좌 선택" : state.view === "alias" ? `${active ? demoProviderName(active.provider) : demoProviderName(state.provider)} 연결 상세` : state.view === "disconnect" ? "연결을 해제할까요?" : `${active ? demoProviderName(active.provider) : ""} 연결 상세`;
	const ConnectionModal = state.view === "disconnect" ? ConfirmationModal : DetailModal;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "connections-layout connections-minimal connections-web-demo",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "saved-connections",
			"aria-label": "등록한 연결",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "connections-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "connections-heading-summary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							ref: gridHeading,
							tabIndex: -1,
							children: ["등록한 연결 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "connection-count",
								children: state.connections.length
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "connection-refresh-note",
							"aria-live": "off",
							children: nextCheckLabel
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "text-button",
						onClick: () => open({ type: "add" }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: Plus }), "연결 추가"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProviderGrid, {
					compactWeb: true,
					compactAction: "details",
					compactBrandDisplayMode: effectiveBrandDisplayMode,
					compactConnectionLabels: Object.fromEntries(state.connections.map((c) => [c.id, connectionPurposeLabel(demoAccounts(c.provider), c.selectedAccountIds, state.aliases, accountDefaultAliases)])),
					items,
					now: state.lastCheckedAt ?? "2026-01-15T03:00:00Z",
					nextCheckLabel,
					lastCheckedAt: state.lastCheckedAt
				}),
				!opened && state.notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					children: state.notice
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ConnectionModal, {
			ref: dialog,
			className: "credential-modal",
			"data-connection-view": state.view,
			"aria-labelledby": titleId,
			onKeyDown: (event) => {
				if (state.view === "alias" && (aliasComposing.current || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)) {
					if (event.key === "Escape") event.preventDefault();
					event.stopPropagation();
					return;
				}
				if (keepWebDemoTabInside(event.currentTarget, event)) event.stopPropagation();
			},
			onCancel: (event) => {
				event.preventDefault();
				act({ type: state.view === "disconnect" ? "cancel-disconnect" : "close" });
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "connection-modal-title",
					children: [state.view !== "picker" && effectiveBrandDisplayMode === "original" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "connection-provider-logo",
						src: publicAssetPath(`/logos/${active?.provider ?? state.provider}.png`),
						alt: "",
						width: 28,
						height: 28
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [state.view === "accounts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "connection-modal-provider",
						children: demoProviderName(state.provider)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: titleId,
						ref: modalHeading,
						tabIndex: -1,
						children: title
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "icon-button",
					"aria-label": "연결 닫기",
					onClick: () => act({ type: "close" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: X })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "connection-modal-body",
				children: [
					state.view === "picker" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "connections-picker",
						children: unsupportedConnectionGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: group.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "connection-service-list",
							"aria-label": group.category,
							children: [group.category === "증권·계좌" && ["kiwoom", "toss"].map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "connection-service-row",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "connection-service-choose",
									onClick: () => dispatch({
										type: "choose",
										provider,
										environment: "live"
									}),
									children: [
										effectiveBrandDisplayMode === "original" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											className: "connection-provider-logo",
											src: publicAssetPath(`/logos/${provider}.png`),
											alt: "",
											width: 28,
											height: 28
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "connection-service-copy",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "connection-service-name",
												children: demoProviderName(provider)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
												className: "connection-service-status",
												children: [
													"가상 계좌 ",
													new Set(state.connections.filter((c) => c.provider === provider).flatMap((c) => c.selectedAccountIds)).size,
													"개"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "connection-service-add",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: Plus })
										})
									]
								})
							}, provider)), group.services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "connection-service-row is-unsupported",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "connection-service-identity",
									children: [effectiveBrandDisplayMode === "original" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: `connection-provider-logo connection-catalogue-future-logo${service.name === "DART" ? " is-wordmark" : ""}`,
										src: catalogueLogos[service.name],
										alt: "",
										width: 28,
										height: 28
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "connection-service-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "connection-service-name",
											children: service.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "connection-service-status",
											children: "추후지원"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(WidgetMetricHelp, {
									label: service.name,
									floating: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										group.category,
										" · ",
										service.requirement
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "현재 연결할 수 없습니다. 지원 일정은 정해지지 않았습니다." })]
								})]
							}, service.name))]
						})] }, group.category))
					}),
					(state.view === "consent" || state.view === "accounts") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "connection-flow-steps",
						"aria-label": "연결 단계",
						children: [!selectingExistingAccounts && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							"aria-current": state.view === "consent" && preparingAttempt === null ? "step" : void 0,
							"data-complete": preparingAttempt !== null || state.view === "accounts",
							"aria-label": preparingAttempt !== null || state.view === "accounts" ? "연결 안내 완료" : "연결 안내",
							children: [(preparingAttempt !== null || state.view === "accounts") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: CircleCheck }), "연결 안내"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							"aria-current": preparingAttempt !== null ? "step" : void 0,
							"data-complete": state.view === "accounts",
							"aria-label": state.view === "accounts" ? "계좌 준비 완료" : "계좌 준비",
							children: [state.view === "accounts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: CircleCheck }), "예시 계좌 준비"]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"aria-current": state.view === "accounts" ? "step" : void 0,
							children: "계좌 선택"
						})]
					}),
					state.view === "consent" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebConnectionCredentialPreview, { provider: state.provider }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "token-consent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "checkbox-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									disabled: preparingAttempt !== null,
									checked: state.consent,
									onChange: (e) => dispatch({
										type: "consent",
										checked: e.target.checked
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "실제 인증·조회가 아닌 웹 가상 연결에 동의합니다." })]
							})
						}),
						preparingAttempt !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebConnectionPreparation, {
							attempt: preparingAttempt,
							onReady: finishPreparation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "provider-actions",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "primary-button",
								disabled: !state.consent || preparingAttempt !== null,
								onClick: () => act({ type: "continue" }),
								children: preparingAttempt !== null ? "연결 준비 중" : "계좌 불러오기"
							})
						})
					] }),
					state.view === "accounts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "connection-account-list",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", { children: [
							"계좌 · ",
							state.selectedAccountIds.length,
							"개 선택"
						] }), demoAccounts(state.provider).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "connection-account-editor",
							"data-selected": state.selectedAccountIds.includes(a.id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "checkbox-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: state.selectedAccountIds.includes(a.id),
									onChange: () => dispatch({
										type: "toggle-account",
										id: a.id
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a.maskedLabel })]
							})
						}, a.id))]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "provider-actions",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "primary-button",
							disabled: !state.selectedAccountIds.length,
							onClick: () => act({ type: "save" }),
							children: active ? "선택 적용" : "연결 추가"
						})
					})] }),
					(state.view === "details" || state.view === "alias") && active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "connection-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "connection-detail-accounts",
								children: demoAccounts(active.provider).filter((a) => active.selectedAccountIds.includes(a.id)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "connection-detail-account",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "connection-detail-account-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [demoProviderName(active.provider), state.aliases[a.id] ?? accountDefaultAliases[a.id] ? ` · ${state.aliases[a.id] ?? accountDefaultAliases[a.id]}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: a.maskedLabel.replace(`${demoProviderName(active.provider)} · `, "") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "text-button connection-account-edit",
										disabled: state.view === "alias",
										"aria-label": `${a.maskedLabel} 별명 편집`,
										onClick: () => act({
											type: "edit-alias",
											id: a.id
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: Pencil }), "별명 편집"]
									})]
								}, a.id))
							}),
							state.view === "alias" && aliasAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								"aria-label": "계좌 별명 수정",
								className: "connection-inline-alias",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "connection-alias-account",
										children: aliasAccount.maskedLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "connection-account-editor connection-alias-editor",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "connection-alias-field",
											children: ["별명", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 32,
												autoComplete: "off",
												onCompositionStart: () => {
													aliasComposing.current = true;
												},
												onCompositionEnd: () => {
													aliasComposing.current = false;
												},
												placeholder: accountDefaultAliases[aliasAccount.id] ?? aliasAccount.aliasPlaceholder,
												value: state.draftAliases[aliasAccount.id] ?? accountDefaultAliases[aliasAccount.id] ?? "",
												onChange: (event) => dispatch({
													type: "alias",
													id: aliasAccount.id,
													value: event.target.value
												})
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WidgetMetricHelp, {
										label: "별명 보관",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "별명은 암호화 없이 이 브라우저에 저장됩니다. 실제 계좌번호·키·개인정보는 입력하지 마세요." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "provider-actions",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "primary-button",
											onClick: () => act({ type: "save" }),
											children: "저장"
										})
									})
								]
							}),
							state.view === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								(active.queryState === "failed" || active.queryState === "partial") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "connection-problem",
									"aria-label": "문제 원인과 해결 방법",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: active.failureKind === "auth-expired" ? "인증 필요" : active.failureKind === "rate-limited" ? "요청 제한" : active.queryState === "partial" ? "일부 자료 미확인" : "자료 확인 실패" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "status",
										children: active.failureKind === "auth-expired" ? "연결을 해제한 뒤 다시 추가해 주세요." : active.failureKind === "rate-limited" ? "체험 대기 30초 · 이후 직접 다시 확인해 주세요." : "원인 미확인 · 자산 0원을 뜻하지 않습니다."
									})]
								}),
								active.queryState !== "failed" && active.queryState !== "partial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "connection-problem connection-status-ok",
									"aria-label": "연결 상태",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: active.queryState === "never" ? "자산 확인 전" : "정상 연결" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: active.queryState === "never" ? "확인을 누르면 이 계좌의 자산을 불러와요." : "마지막 확인에서 자료를 모두 불러왔어요." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "provider-actions",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "secondary-button",
											disabled: active.failureKind === "auth-expired",
											onClick: () => act({
												type: "retry",
												now: Date.now()
											}),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: RefreshCw }), active.queryState === "failed" || active.queryState === "partial" ? "다시 확인" : "확인"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "text-button",
											onClick: () => act({ type: "edit-accounts" }),
											children: "계좌 선택 변경"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "text-button",
											onClick: () => act({ type: "disconnect" }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, { icon: Unlink }), "연결 해제"]
										})
									]
								})
							] })
						]
					}),
					state.view === "disconnect" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "disconnect-confirm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "이 화면의 연결만 제거합니다." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "provider-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: () => act({ type: "cancel-disconnect" }),
								children: "해제 취소"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "secondary-button small",
								onClick: () => act({ type: "confirm-disconnect" }),
								children: "연결 해제"
							})]
						})]
					}),
					opened && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						"aria-live": "polite",
						children: state.notice
					}),
					(state.view === "alias" || state.view === "details") && storageNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						children: storageNotice
					})
				]
			})]
		})]
	});
}
var import_react, import_jsx_runtime, noConnectionSubscription;
function init_WebDemoConnections$1() {
	return (init_WebDemoConnections$1 = __esmMin((() => {
		init_surfaces();
		import_react = require_react();
		init_circle_check(), init_pencil(), init_plus(), init_refresh_cw(), init_unlink(), init_x();
		init_WidgetMetricHelp();
		init_WebDemoConnections();
		init_BrandDisplayContext();
		init_AppIcon();
		init_ProviderGrid();
		init_WebConnectionPreparation();
		init_connections_catalog();
		init_catalogueLogos();
		init_connections_hub();
		init_WebDemoConnectionsState();
		import_jsx_runtime = require_jsx_runtime();
		noConnectionSubscription = () => () => {};
	})))();
}
//#endregion
init_WebDemoConnections$1();
export { WebConnectionCredentialPreview, WebDemoConnections, connectionPurposeLabel };
