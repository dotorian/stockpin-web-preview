import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../public-local-current-refresh-v1/work/src/charts/chart-surface.css
function init_chart_surface() {
	return (init_chart_surface = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/charts/chart-surface.css";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/charts/chartSurface.ts
/** One visual contract, independent of currency, OHLC and data supply. */
function chartSeriesColors(dark, direction) {
	return {
		up: "#e05a5a",
		down: "#5a7fe0",
		line: direction === "up" ? "#e05a5a" : direction === "down" ? "#5a7fe0" : dark ? "#C1C1C1" : "#01A525"
	};
}
function chartSurfaceOptions(dark) {
	return {
		layout: {
			background: { color: dark ? "#111111" : "#F8F8F9" },
			textColor: dark ? "#C1C1C1" : "#3E3E3F",
			fontFamily: "Pretendard, -apple-system, BlinkMacSystemFont, sans-serif",
			fontSize: 12,
			attributionLogo: true
		},
		grid: {
			vertLines: { visible: false },
			horzLines: { visible: false }
		},
		rightPriceScale: {
			visible: true,
			borderVisible: false,
			entireTextOnly: true,
			scaleMargins: {
				top: .08,
				bottom: .08
			}
		},
		timeScale: {
			visible: true,
			borderVisible: false,
			timeVisible: false,
			rightOffset: 0
		},
		handleScale: {
			mouseWheel: true,
			pinch: true,
			axisPressedMouseMove: {
				time: true,
				price: false
			}
		},
		handleScroll: {
			mouseWheel: true,
			pressedMouseMove: true,
			horzTouchDrag: true,
			vertTouchDrag: false
		}
	};
}
function init_chartSurface() {
	return (init_chartSurface = __esmMin((() => {
		init_chart_surface();
	})))();
}
//#endregion
export { init_chart_surface as i, chartSurfaceOptions as n, init_chartSurface as r, chartSeriesColors as t };
