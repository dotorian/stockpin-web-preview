import { n as __esmMin } from "./rolldown-runtime-CPHnOetI.js";
import { n as require_react } from "./jsx-runtime-DKEZLNu-.js";
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase;
function init_toKebabCase() {
	return (init_toKebabCase = __esmMin((() => {
		toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
	})))();
}
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function toLucideIconData(iconName, iconNode, aliases = []) {
	if (iconNode == null) throw new Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: toKebabCase(iconName),
		size: 24,
		node: iconNode,
		...aliases.length > 0 ? { aliases } : {}
	};
}
function init_toLucideIconData() {
	return (init_toLucideIconData = __esmMin((() => {
		init_toKebabCase();
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase;
function init_toCamelCase() {
	return (init_toCamelCase = __esmMin((() => {
		toCamelCase = (string) => {
			/**
			* @license lucide-react v1.59.0 - ISC
			*
			* This source code is licensed under the ISC license.
			* See the LICENSE file in the root directory of this source tree.
			*/
			let out = "";
			let upperNext = false;
			for (const ch of string) {
				if (ch === "-" || ch === "_" || ch <= " ") {
					upperNext = out.length > 0;
					continue;
				}
				if (out.length === 0) out += ch.toLowerCase();
				else out += upperNext ? ch.toUpperCase() : ch;
				upperNext = false;
			}
			return out;
		};
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase;
function init_toPascalCase() {
	return (init_toPascalCase = __esmMin((() => {
		init_toCamelCase();
		toPascalCase = (string) => {
			/**
			* @license lucide-react v1.59.0 - ISC
			*
			* This source code is licensed under the ISC license.
			* See the LICENSE file in the root directory of this source tree.
			*/
			const camelCase = toCamelCase(string);
			return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
		};
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses;
function init_mergeClasses() {
	return (init_mergeClasses = __esmMin((() => {
		mergeClasses = (...classes) => classes.filter((className, index, array) => {
			/**
			* @license lucide-react v1.59.0 - ISC
			*
			* This source code is licensed under the ISC license.
			* See the LICENSE file in the root directory of this source tree.
			*/
			return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
		}).join(" ").trim();
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes;
function init_defaultAttributes() {
	return (init_defaultAttributes = __esmMin((() => {
		defaultAttributes = {
			xmlns: "http://www.w3.org/2000/svg",
			width: 24,
			height: 24,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": 2,
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		};
	})))();
}
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function isDefined(value) {
	return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
	const attributeNames = params.attributeNames ?? {};
	const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
	const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
	const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
	const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
	const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
	const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
	const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
	const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
				attrs[getAttributeName(attrName)] = value;
				return attrs;
			}, {}),
			..."color" in params && params.color && { [getAttributeName("stroke")]: params.color },
			..."size" in params && isDefined(params.size) && {
				[getAttributeName("width")]: params.size,
				[getAttributeName("height")]: params.size
			},
			..."width" in params && isDefined(params.width) && { [getAttributeName("width")]: params.width },
			..."height" in params && isDefined(params.height) && { [getAttributeName("height")]: params.height },
			[getAttributeName("stroke-width")]: calculatedStrokeWidth,
			...className && { [getAttributeName("class")]: className },
			[getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
			...params.hasA11yProp === false ? { [getAttributeName("aria-hidden")]: "true" } : {},
			..."attributes" in params && params.attributes
		},
		icon.node.map((child) => {
			const [name, attrs, children] = child;
			const nextAttrs = params.nonScalingStroke ? {
				[getAttributeName("vector-effect")]: "non-scaling-stroke",
				...attrs
			} : attrs;
			return children ? [
				name,
				nextAttrs,
				children
			] : [name, nextAttrs];
		})
	];
}
function init_buildLucideIconNode() {
	return (init_buildLucideIconNode = __esmMin((() => {
		init_defaultAttributes();
		init_mergeClasses();
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function buildLucideIconForReact(icon, params = {}) {
	return buildLucideIconNode(icon, {
		...params,
		attributeNames: {
			...params.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
function init_buildLucideIconForReact() {
	return (init_buildLucideIconForReact = __esmMin((() => {
		init_buildLucideIconNode();
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp;
function init_hasA11yProp() {
	return (init_hasA11yProp = __esmMin((() => {
		hasA11yProp = (props) => {
			/**
			* @license lucide-react v1.59.0 - ISC
			*
			* This source code is licensed under the ISC license.
			* See the LICENSE file in the root directory of this source tree.
			*/
			for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
			return false;
		};
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/context.mjs
var import_react$2, LucideContext, useLucideContext;
function init_context() {
	return (init_context = __esmMin((() => {
		import_react$2 = require_react();
		LucideContext = (0, import_react$2.createContext)({});
		useLucideContext = () => (0, import_react$2.useContext)(LucideContext);
	})))();
}
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/Icon.mjs
var import_react$1, Icon;
function init_Icon() {
	return (init_Icon = __esmMin((() => {
		import_react$1 = require_react();
		init_mergeClasses();
		init_buildLucideIconForReact();
		init_hasA11yProp();
		init_context();
		Icon = (0, import_react$1.forwardRef)(({ color, size, width, height, strokeWidth, absoluteStrokeWidth, nonScalingStroke, className = "", children, iconNode = [], icon = {
			node: iconNode,
			aliases: [],
			size: 24
		}, ...rest }, ref) => {
			/**
			* @license lucide-react v1.59.0 - ISC
			*
			* This source code is licensed under the ISC license.
			* See the LICENSE file in the root directory of this source tree.
			*/
			const { size: contextSize = 24, strokeWidth: contextStrokeWidth = 2, absoluteStrokeWidth: contextAbsoluteStrokeWidth = false, nonScalingStroke: contextNonScalingStroke = false, color: contextColor = "currentColor", className: contextClass = "" } = useLucideContext() ?? {};
			const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
			const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
				color: color ?? contextColor,
				width: width ?? size ?? contextSize,
				height: height ?? size ?? contextSize,
				strokeWidth: strokeWidth ?? contextStrokeWidth,
				absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
				nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
				className: mergeClasses(contextClass, className),
				hasA11yProp: hasAccessibleProp,
				attributes: rest
			});
			return (0, import_react$1.createElement)(name, {
				ref,
				...svgAttributes
			}, [...builtIconNode.map(([tag, attrs]) => (0, import_react$1.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]);
		});
	})))();
}
//#endregion
//#region ../web-editor-20261211/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
/**
* @license lucide-react v1.59.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
	const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		icon: iconData,
		className,
		...props
	}));
	if (iconData.name) Component.displayName = toPascalCase(iconData.name);
	return Component;
}
var import_react;
function init_createLucideIcon() {
	return (init_createLucideIcon = __esmMin((() => {
		import_react = require_react();
		init_toLucideIconData();
		init_toPascalCase();
		init_Icon();
	})))();
}
//#endregion
//#region src/components/ui/tooltip-layout.ts
function centeredTooltipLeft(trigger, panelWidth, viewportWidth, viewportLeft = 0) {
	const edge = TOOLTIP_LAYOUT.safeMargin;
	return Math.max(viewportLeft + edge, Math.min((trigger.left + trigger.right - panelWidth) / 2, viewportLeft + viewportWidth - edge - panelWidth));
}
function calculateTooltipPosition(trigger, panel, viewport) {
	const left = viewport.left ?? 0, top = viewport.top ?? 0, margin = TOOLTIP_LAYOUT.safeMargin, gap = TOOLTIP_LAYOUT.gap;
	const below = trigger.bottom + gap, side = below + panel.height <= top + viewport.height - margin ? "bottom" : "top";
	return {
		left: centeredTooltipLeft(trigger, panel.width, viewport.width, left),
		top: Math.max(top + margin, Math.min(side === "bottom" ? below : trigger.top - gap - panel.height, top + viewport.height - margin - panel.height)),
		side
	};
}
/** Optical glyph bounds, not the transparent pointer/touch target. */
function getTooltipAnchorRect(trigger) {
	const svg = trigger.querySelector("svg");
	if (svg) {
		try {
			const b = svg.getBBox(), m = svg.getScreenCTM();
			if (m && b.width > 0 && b.height > 0) {
				const points = [
					[b.x, b.y],
					[b.x + b.width, b.y],
					[b.x, b.y + b.height],
					[b.x + b.width, b.y + b.height]
				].map(([x, y]) => {
					const p = svg.createSVGPoint();
					p.x = x;
					p.y = y;
					return p.matrixTransform(m);
				});
				return {
					left: Math.min(...points.map((p) => p.x)),
					right: Math.max(...points.map((p) => p.x)),
					top: Math.min(...points.map((p) => p.y)),
					bottom: Math.max(...points.map((p) => p.y))
				};
			}
		} catch {}
		const rect = svg.getBoundingClientRect();
		if (rect.width && rect.height) return rect;
	}
	return trigger.getBoundingClientRect();
}
var TOOLTIP_LAYOUT;
function init_tooltip_layout() {
	return (init_tooltip_layout = __esmMin((() => {
		TOOLTIP_LAYOUT = Object.freeze({
			maxWidth: 240,
			safeMargin: 8,
			gap: 8
		});
	})))();
}
//#endregion
export { init_tooltip_layout as a, getTooltipAnchorRect as i, calculateTooltipPosition as n, createLucideIcon as o, centeredTooltipLeft as r, init_createLucideIcon as s, TOOLTIP_LAYOUT as t };
