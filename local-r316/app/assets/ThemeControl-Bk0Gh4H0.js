import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-dIOOiOwr.js";
import { n as init_createLucideIcon, t as createLucideIcon } from "./createLucideIcon-CVvypVbf.js";
import { n as init_check, t as Check } from "./check-DH370lP5.js";
import { h as init_info, m as Info, o as AppIcon, u as init_AppIcon } from "./tooltip-layout-BshoryMg.js";
import { n as init_Tooltip, t as Tooltip } from "./Tooltip-Czus30h0.js";
//#region ../../../../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
var __iconData$2, LoaderCircle;
function init_loader_circle() {
	return (init_loader_circle = __esmMin((() => {
		init_createLucideIcon();
		__iconData$2 = {
			name: "loader-circle",
			size: 24,
			node: [["path", {
				d: "M21 12a9 9 0 1 1-6.219-8.56",
				key: "13zald"
			}]],
			aliases: ["loader-2"]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData$2.node;
		LoaderCircle = createLucideIcon(__iconData$2);
	})))();
}
//#endregion
//#region ../../../../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/moon.mjs
var __iconData$1, Moon;
function init_moon() {
	return (init_moon = __esmMin((() => {
		init_createLucideIcon();
		__iconData$1 = {
			name: "moon",
			size: 24,
			node: [["path", {
				d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
				key: "kfwtm"
			}]]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData$1.node;
		Moon = createLucideIcon(__iconData$1);
	})))();
}
//#endregion
//#region ../../../../../stockpin-local-goal40/native-step40-20261117/web-test-runtime/node_modules/lucide-react/dist/esm/icons/sun.mjs
var __iconData, Sun;
function init_sun() {
	return (init_sun = __esmMin((() => {
		init_createLucideIcon();
		__iconData = {
			name: "sun",
			size: 24,
			node: [
				["circle", {
					cx: "12",
					cy: "12",
					r: "4",
					key: "4exip2"
				}],
				["path", {
					d: "M12 2v2",
					key: "tus03m"
				}],
				["path", {
					d: "M12 20v2",
					key: "1lh1kg"
				}],
				["path", {
					d: "m4.93 4.93 1.41 1.41",
					key: "149t6j"
				}],
				["path", {
					d: "m17.66 17.66 1.41 1.41",
					key: "ptbguv"
				}],
				["path", {
					d: "M2 12h2",
					key: "1t8f8n"
				}],
				["path", {
					d: "M20 12h2",
					key: "1q8mjw"
				}],
				["path", {
					d: "m6.34 17.66-1.41 1.41",
					key: "1m8zz5"
				}],
				["path", {
					d: "m19.07 4.93-1.41 1.41",
					key: "1shlcs"
				}]
			]
		};
		/**
		* @license lucide-react v1.59.0 - ISC
		*
		* This source code is licensed under the ISC license.
		* See the LICENSE file in the root directory of this source tree.
		*/
		__iconData.node;
		Sun = createLucideIcon(__iconData);
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/components/ui/status-mark.css
function init_status_mark() {
	return (init_status_mark = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/components/ui/status-mark.css?v=32e022fa008f0c5ae25a7e1ee65c7aaf71f2d37248708d3aabdba730c1bb564f";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/components/ui/StatusMark.tsx
/** 표시 전용. 실제 완료/실패의 판단과 안내 문구는 원 caller가 소유한다. */
function StatusMark({ state }) {
	return /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)("span", {
		className: "status-mark",
		"data-state": state,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime$1.jsx)(AppIcon, {
			icon: state === "pending" ? LoaderCircle : state === "complete" ? Check : Info,
			size: 14
		})
	});
}
var import_jsx_runtime$1;
function init_StatusMark() {
	return (init_StatusMark = __esmMin((() => {
		init_check(), init_info(), init_loader_circle();
		init_AppIcon();
		init_status_mark();
		import_jsx_runtime$1 = require_jsx_runtime();
	})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/settings/ThemeControl.tsx
function initializeTheme() {
	let theme = "dark";
	try {
		if (localStorage.getItem(key) === "light") theme = "light";
	} catch {}
	document.documentElement.dataset.theme = theme;
	return theme;
}
function ThemeControl() {
	const [theme, setTheme] = (0, import_react.useState)(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "light" ? "light" : "dark");
	const [saveFailures, setSaveFailures] = (0, import_react.useState)(() => typeof document === "undefined" ? 0 : themeSaveFailures.get(document) ?? 0);
	const [hint, setHint] = (0, import_react.useState)(null);
	const [saveConfirmed, setSaveConfirmed] = (0, import_react.useState)(false);
	const hintAnchor = (0, import_react.useRef)(null);
	const dismissHint = (0, import_react.useCallback)(() => setHint(null), []);
	const saveTheme = (value) => {
		setSaveConfirmed(false);
		try {
			const previous = localStorage.getItem(key);
			if (previous !== null && previous !== "dark" && previous !== "light") throw new Error("UNSUPPORTED_THEME_PREFERENCE");
			localStorage.setItem(key, value);
			if (localStorage.getItem(key) !== value) throw new Error("THEME_SAVE_UNCONFIRMED");
			themeSaveFailures.delete(document);
			setSaveFailures(0);
			setSaveConfirmed(true);
		} catch {
			const failures = (themeSaveFailures.get(document) ?? 0) + 1;
			themeSaveFailures.set(document, failures);
			setSaveFailures(failures);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "theme-preference",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "theme-control",
			role: "group",
			"aria-label": "테마 선택",
			children: [hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
				anchor: hintAnchor,
				onDismiss: dismissHint,
				children: hint
			}), [[
				"light",
				"라이트 테마",
				Sun
			], [
				"dark",
				"다크 테마",
				Moon
			]].map(([value, label, icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "icon-button",
				"aria-label": label,
				"data-icon-name-tooltip": "true",
				"aria-pressed": theme === value,
				onMouseEnter: (event) => {
					hintAnchor.current = event.currentTarget;
					setHint(label);
				},
				onMouseLeave: (event) => {
					if (event.currentTarget.ownerDocument.activeElement !== event.currentTarget) setHint(null);
				},
				onFocus: (event) => {
					hintAnchor.current = event.currentTarget;
					setHint(label);
				},
				onBlur: (event) => {
					if (!event.currentTarget.matches(":hover")) setHint(null);
				},
				onClick: () => {
					document.documentElement.dataset.theme = value;
					setTheme(value);
					saveTheme(value);
					dismissHint();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppIcon, {
					icon,
					size: 18
				})
			}, value))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "theme-save-status",
			role: "status",
			"aria-live": "polite",
			"aria-atomic": "true",
			children: [saveFailures > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "theme-save-message",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusMark, { state: "unconfirmed" }), "저장을 확인하지 못했어요. 현재 창에는 적용돼요."]
			}, saveFailures), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "theme-save-retry",
				"aria-label": "테마 다시 저장",
				onClick: (event) => {
					event.currentTarget.closest(".theme-preference")?.querySelector(".theme-control [aria-pressed='true']")?.focus();
					saveTheme(theme);
				},
				children: "다시 저장"
			})] }), saveFailures === 0 && saveConfirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "theme-save-message",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusMark, { state: "complete" }), "테마 저장 확인됨"]
			})]
		})]
	});
}
var import_react, import_jsx_runtime, key, themeSaveFailures;
function init_ThemeControl() {
	return (init_ThemeControl = __esmMin((() => {
		import_react = require_react();
		init_sun(), init_moon();
		init_AppIcon();
		init_Tooltip();
		init_StatusMark();
		import_jsx_runtime = require_jsx_runtime();
		key = "stockpin.display.theme";
		themeSaveFailures = /* @__PURE__ */ new WeakMap();
	})))();
}
//#endregion
export { init_StatusMark as a, StatusMark as i, init_ThemeControl as n, LoaderCircle as o, initializeTheme as r, init_loader_circle as s, ThemeControl as t };
