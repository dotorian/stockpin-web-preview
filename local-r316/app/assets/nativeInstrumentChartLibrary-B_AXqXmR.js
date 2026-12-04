import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { b as init_lightweight_charts_standalone_production, o as Ks, p as Ve, v as he } from "./lightweight-charts.standalone.production-cKNrSY6N.js";
//#region ../shared-stock-search-and-share-20261205-v1/public-work/src/features/instrument/nativeInstrumentChartLibrary.ts
var nativeInstrumentChartLibrary;
function init_nativeInstrumentChartLibrary() {
	return (init_nativeInstrumentChartLibrary = __esmMin((() => {
		init_lightweight_charts_standalone_production();
		nativeInstrumentChartLibrary = {
			LineSeries: he,
			CandlestickSeries: Ve,
			createChart(container, options) {
				const chart = Ks(container, options);
				const series = /* @__PURE__ */ new Map();
				return {
					addSeries(definition, seriesOptions) {
						if (definition !== he && definition !== Ve) throw new Error("Unsupported stock chart series");
						const actual = chart.addSeries(definition === he ? he : Ve, seriesOptions);
						const port = { setData(data) {
							actual.setData(data.map((point) => ({
								...point,
								time: typeof point.time === "number" ? point.time : point.time
							})));
						} };
						series.set(port, actual);
						return port;
					},
					removeSeries(port) {
						const actual = series.get(port);
						if (!actual) throw new Error("Unknown stock chart series");
						chart.removeSeries(actual);
						series.delete(port);
					},
					remove() {
						chart.remove();
						series.clear();
					},
					applyOptions(options) {
						chart.applyOptions(options);
					},
					timeScale() {
						return chart.timeScale();
					},
					subscribeCrosshairMove(callback) {
						chart.subscribeCrosshairMove(callback);
					},
					unsubscribeCrosshairMove(callback) {
						chart.unsubscribeCrosshairMove(callback);
					}
				};
			}
		};
	})))();
}
//#endregion
export { nativeInstrumentChartLibrary as n, init_nativeInstrumentChartLibrary as t };
