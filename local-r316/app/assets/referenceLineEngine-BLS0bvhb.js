import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { n as chartSurfaceOptions, r as init_chartSurface, t as chartSeriesColors } from "./chartSurface-LU0FOvo_.js";
import { t as createReferenceAnnotations } from "./referenceChartAnnotations-BL3kqg8V.js";
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/referenceLineEngine.ts
function referenceLineSegments(points, dates, allowZero = false) {
	const valid = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
	const indices = /* @__PURE__ */ new Map();
	let previous = "";
	for (const [index, date] of dates.entries()) {
		if (!valid(date) || date <= previous) throw TypeError("관측 날짜 확인 필요");
		indices.set(date, index);
		previous = date;
	}
	const segments = [];
	let last = -2;
	previous = "";
	for (const point of points) {
		const index = indices.get(point.date);
		if (!valid(point.date) || point.date <= previous || index === void 0 || !Number.isFinite(point.value) || point.value < 0 || !allowZero && point.value === 0) throw TypeError("참고환율 관측 확인 필요");
		if (index !== last + 1) segments.push([]);
		segments.at(-1).push({
			time: point.date,
			value: point.value
		});
		last = index;
		previous = point.date;
	}
	return segments;
}
function referenceKeyboardPoint(points, date, key) {
	if (!points.length || ![
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End"
	].includes(key)) return null;
	const found = points.findIndex((p) => p.date === date), current = found < 0 ? points.length - 1 : found;
	return points[key === "Home" ? 0 : key === "End" ? points.length - 1 : key === "ArrowLeft" ? Math.max(0, current - 1) : Math.min(points.length - 1, current + 1)];
}
/** Engine/style lineage: legacy useChartEngine + chart-colors; index baseline is explicit opt-in.
* The legacy network/events/compare/trade hooks and OHLC/volume contract are not reused.
*/
function createReferenceLineChart(container, points, dates, options, load = () => import("./lightweight-charts.standalone.production-BJqrNIcl.js")) {
	const segments = referenceLineSegments(points, dates, options.allowZero);
	const comparisons = (options.comparisons ?? []).map((item) => ({
		...item,
		segments: referenceLineSegments(item.points, dates, options.allowZero)
	}));
	let disposed = false, chart = null;
	if (options.baselinePrice !== void 0 && (!Number.isFinite(options.baselinePrice) || options.baselinePrice < 0 || !options.allowZero && options.baselinePrice === 0)) throw new TypeError("기준값 확인 필요");
	if (options.calendarDates) referenceLineSegments(points, options.calendarDates, options.allowZero);
	let hoverHandler = null;
	let annotations = null, clickHandler = null;
	const destroy = () => {
		if (disposed) return;
		disposed = true;
		annotations?.dispose();
		annotations = null;
		if (chart && clickHandler) chart.unsubscribeClick(clickHandler);
		clickHandler = null;
		if (chart && hoverHandler) chart.unsubscribeCrosshairMove(hoverHandler);
		hoverHandler = null;
		chart?.remove();
		chart = null;
	};
	const ready = load().then((engine) => {
		if (disposed) return false;
		try {
			chart = engine.createChart(container, {
				autoSize: true,
				...chartSurfaceOptions(options.dark),
				crosshair: { mode: engine.CrosshairMode.Magnet },
				localization: { locale: "ko-KR" }
			});
			segments.forEach((data, index) => {
				const shared = {
					lineWidth: 2,
					lineVisible: data.length > 1,
					priceLineVisible: false,
					lastValueVisible: index === segments.length - 1,
					pointMarkersVisible: data.length === 1,
					priceFormat: {
						type: "custom",
						minMove: 1e-8,
						formatter: (value) => {
							if (value > 0 && value < 10 ** -options.digits) return `<${(10 ** -options.digits).toFixed(options.digits)}`;
							return new Intl.NumberFormat("ko-KR", {
								minimumFractionDigits: options.digits,
								maximumFractionDigits: options.digits
							}).format(value);
						}
					}
				};
				const series = options.baselinePrice === void 0 ? chart.addSeries(engine.LineSeries, {
					...shared,
					color: chartSeriesColors(options.dark, options.direction).line
				}) : chart.addSeries(engine.BaselineSeries, {
					...shared,
					baseValue: {
						type: "price",
						price: options.baselinePrice
					},
					topLineColor: chartSeriesColors(options.dark).up,
					bottomLineColor: chartSeriesColors(options.dark).down,
					topFillColor1: "transparent",
					topFillColor2: "transparent",
					bottomFillColor1: "transparent",
					bottomFillColor2: "transparent"
				});
				const known = new Map(data.map((p) => [p.time, p]));
				series.setData(index === 0 && options.calendarDates ? options.calendarDates.map((time) => known.get(time) ?? { time }) : data);
				if (index === 0 && options.baselinePrice !== void 0) series.createPriceLine({
					price: options.baselinePrice,
					color: "#a7a7a7",
					lineWidth: 1,
					lineStyle: engine.LineStyle.Dashed,
					axisLabelVisible: false,
					title: "기간 최초 유효 관측값"
				});
				if (index === 0 && options.drawingEnabled) {
					annotations = createReferenceAnnotations({
						priceAt: (y) => series.coordinateToPrice(y),
						create: (price) => series.createPriceLine({
							price,
							color: "#a7a7a7",
							lineWidth: 1,
							lineStyle: engine.LineStyle.Dashed,
							axisLabelVisible: true,
							title: "내 기준선"
						}),
						remove: (line) => series.removePriceLine(line)
					}, options.onAnnotationsChange ?? (() => {}));
					clickHandler = (event) => {
						if (event.time !== void 0 && event.point && event.point.x >= 0 && event.point.x < container.clientWidth && event.point.y >= 0 && event.point.y < container.clientHeight) annotations?.addAt(event.point.y);
					};
					chart.subscribeClick(clickHandler);
				}
			});
			if (options.bridgeMissing) for (let index = 1; index < segments.length; index++) {
				const style = {
					title: "미제공 구간 · 가격 생성 없음",
					lineWidth: 1,
					lineStyle: engine.LineStyle.Dashed,
					lastValueVisible: false,
					priceLineVisible: false,
					crosshairMarkerVisible: false
				};
				(options.baselinePrice === void 0 ? chart.addSeries(engine.LineSeries, {
					...style,
					color: "#a7a7a777"
				}) : chart.addSeries(engine.BaselineSeries, {
					...style,
					baseValue: {
						type: "price",
						price: options.baselinePrice
					},
					topLineColor: "#e05a5a77",
					bottomLineColor: "#5a7fe077",
					topFillColor1: "transparent",
					topFillColor2: "transparent",
					bottomFillColor1: "transparent",
					bottomFillColor2: "transparent"
				})).setData([segments[index - 1].at(-1), segments[index][0]]);
			}
			comparisons.forEach((item) => item.segments.forEach((data) => {
				chart.addSeries(engine.LineSeries, {
					title: item.label,
					color: "#a7a7a77a",
					lineStyle: engine.LineStyle.Dashed,
					lineWidth: 1,
					priceLineVisible: false,
					lastValueVisible: false,
					crosshairMarkerVisible: false
				}).setData(data);
			}));
			if (options.onHover) {
				hoverHandler = (event) => {
					const t = event.time;
					const date = typeof t === "object" ? `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}` : typeof t === "string" ? t : null;
					options.onHover(event.point && date ? points.find((p) => p.date === date) ?? null : null);
				};
				chart.subscribeCrosshairMove(hoverHandler);
			}
			chart.timeScale().fitContent();
			return true;
		} catch (error) {
			annotations?.dispose();
			annotations = null;
			if (chart && clickHandler) chart.unsubscribeClick(clickHandler);
			clickHandler = null;
			chart?.remove();
			chart = null;
			throw error;
		}
	});
	/** Geometry of the actual price pane only. This does not create a source observation. */
	const addDrawingAtRatio = (ratio) => {
		if (disposed || !annotations || !chart || !Number.isFinite(ratio) || ratio < 0 || ratio > 1) return false;
		try {
			const height = chart.panes()[0]?.getHeight();
			if (height === void 0 || !Number.isFinite(height) || height <= 0) return false;
			return annotations.addAt((height - 1) * ratio);
		} catch {
			return false;
		}
	};
	return {
		ready,
		destroy,
		fit: () => chart?.timeScale().fitContent(),
		setDrawing: (value) => annotations?.setArmed(value) ?? false,
		addDrawingAtRatio,
		undoDrawing: () => annotations?.undo() ?? false,
		clearDrawings: () => annotations?.clear() ?? false
	};
}
function init_referenceLineEngine() {
	return (init_referenceLineEngine = __esmMin((() => {
		init_chartSurface();
	})))();
}
//#endregion
export { referenceLineSegments as i, init_referenceLineEngine as n, referenceKeyboardPoint as r, createReferenceLineChart as t };
