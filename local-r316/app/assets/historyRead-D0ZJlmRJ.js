import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { a as init_portfolio, i as decimalRatioPercent, r as compareDecimalStrings, t as addDecimalStrings } from "./portfolio-vaq7veGF.js";
import { n as isObservationDate, r as isUTCReceivedAt } from "./publicObservationTime-C8VMPwCp.js";
import { i as referenceLineSegments, n as init_referenceLineEngine } from "./referenceLineEngine-BLS0bvhb.js";
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/observations.json
var observations_default;
function init_observations() {
	return (init_observations = __esmMin((() => {
		observations_default = {
			schema: "personal-index-daily-v1",
			items: [
				{
					"id": "nasdaq",
					"series": "NASDAQCOM",
					"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=NASDAQCOM",
					"receivedAt": "2026-11-22T03:38:06.286658+00:00",
					"observations": [{
						"date": "2026-11-18",
						"close": "24429.880"
					}, {
						"date": "2026-11-19",
						"close": "23879.200"
					}],
					"rawSha256": "cdeaae283d51e56967d2af102bb8621fae0a43df95513991e892495050ba053f"
				},
				{
					"id": "sp500",
					"series": "SP500",
					"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500",
					"receivedAt": "2026-11-22T03:38:06.358779+00:00",
					"observations": [{
						"date": "2026-11-18",
						"close": "7323.63"
					}, {
						"date": "2026-11-19",
						"close": "7175.83"
					}],
					"rawSha256": "956d4a10a289d499f89029d6f7fb72cf5d48ca709c414e71a52f0a2076f82242"
				},
				{
					"id": "dowjones",
					"series": "DJIA",
					"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DJIA",
					"receivedAt": "2026-11-22T03:38:06.407293+00:00",
					"observations": [{
						"date": "2026-11-19",
						"close": "49097.06"
					}, {
						"date": "2026-11-20",
						"close": "48147.33"
					}],
					"rawSha256": "6b352c594979792ee904eb0f7820a31e0962cb4c60671340c1a2643220d11793"
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/kr-observations.json
var kr_observations_default;
function init_kr_observations() {
	return (init_kr_observations = __esmMin((() => {
		kr_observations_default = {
			schema: "personal-npay-index-v1",
			items: [
				{
					"id": "kospi",
					"symbol": "KOSPI",
					"name": "코스피",
					"source": "https://polling.finance.naver.com/api/realtime/domestic/index/KOSPI,KOSDAQ,KPI200",
					"date": "2026-11-20",
					"sourceAt": "2026-11-20T20:15:00+09:00",
					"sourceTimeField": "localTradedAt",
					"receivedAt": "2026-11-22T04:08:20.192042+00:00",
					"value": "4869.96",
					"change": "-267.93",
					"percent": "-5.21",
					"marketState": "CLOSE",
					"delayRaw": 0,
					"delaySeconds": null,
					"rawSha256": "8f9a8099b3ec8440f39c6e6e1ec65caaf28a5144cac620bc3bbdc69040977973"
				},
				{
					"id": "kosdaq",
					"symbol": "KOSDAQ",
					"name": "코스닥",
					"source": "https://polling.finance.naver.com/api/realtime/domestic/index/KOSPI,KOSDAQ,KPI200",
					"date": "2026-11-20",
					"sourceAt": "2026-11-20T20:15:00+09:00",
					"sourceTimeField": "localTradedAt",
					"receivedAt": "2026-11-22T04:08:20.192042+00:00",
					"value": "645.68",
					"change": "-39.13",
					"percent": "-5.71",
					"marketState": "CLOSE",
					"delayRaw": 0,
					"delaySeconds": null,
					"rawSha256": "8f9a8099b3ec8440f39c6e6e1ec65caaf28a5144cac620bc3bbdc69040977973"
				},
				{
					"id": "kospi200",
					"symbol": "KPI200",
					"name": "코스피 200",
					"source": "https://polling.finance.naver.com/api/realtime/domestic/index/KOSPI,KOSDAQ,KPI200",
					"date": "2026-11-20",
					"sourceAt": "2026-11-20T20:15:00+09:00",
					"sourceTimeField": "localTradedAt",
					"receivedAt": "2026-11-22T04:08:20.192042+00:00",
					"value": "755.34",
					"change": "-44.23",
					"percent": "-5.53",
					"marketState": "CLOSE",
					"delayRaw": 0,
					"delaySeconds": null,
					"rawSha256": "8f9a8099b3ec8440f39c6e6e1ec65caaf28a5144cac620bc3bbdc69040977973"
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/sox-observation.json
var sox_observation_default;
function init_sox_observation() {
	return (init_sox_observation = __esmMin((() => {
		sox_observation_default = {
			schema: "personal-sox-last-v1",
			identity: "PHLX Semiconductor Sector Index (SOX)",
			source: "https://indexes.nasdaq.com/Index/Overview/SOX",
			sourceDateText: "11/20/2026",
			date: "2026-11-20",
			value: "8408.59",
			receivedAt: "2026-11-22T03:53:46.394119+00:00",
			rawSha256: "8f2f9a4b787fa288444e40048508036bc3cd9b8dc29fc58af1c0b10bf91729b4",
			priceType: "publisher-last-date-only",
			marketState: null,
			delay: null,
			exactSourceTime: null
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/read.ts
function record$1(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
function readPersonalIndexSnapshot(value, id) {
	if (!Object.hasOwn(series$3, id) || !record$1(value) || value.schema !== "personal-index-daily-v1" || !Array.isArray(value.items) || value.items.length > 7) return null;
	const candidates = value.items.filter((v) => record$1(v) && v.id === id);
	if (candidates.length !== 1) return null;
	const item = candidates[0];
	if (!record$1(item) || item.series !== series$3[id] || item.url !== "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + series$3[id] || !isUTCReceivedAt(item.receivedAt) || typeof item.rawSha256 !== "string" || !/^[a-f0-9]{64}$/.test(item.rawSha256) || !Array.isArray(item.observations) || item.observations.length !== 2) return null;
	const rows = [];
	for (const row of item.observations) {
		if (!record$1(row) || !isObservationDate(row.date) || row.date > item.receivedAt.slice(0, 10) || typeof row.close !== "string" || row.close.length > 32 || !/^(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.close) || compareDecimalStrings(row.close, "0") <= 0) return null;
		rows.push(Object.freeze({
			date: row.date,
			close: row.close
		}));
	}
	if (rows[0].date >= rows[1].date) return null;
	return Object.freeze({
		previous: rows[0],
		latest: rows[1],
		receivedAt: item.receivedAt,
		url: item.url,
		series: series$3[id]
	});
}
function indexSnapshotComparison(quote) {
	const delta = addDecimalStrings(quote.latest.close, "-" + quote.previous.close), percent = decimalRatioPercent(delta, quote.previous.close), sign = compareDecimalStrings(delta, "0");
	return {
		delta,
		percent,
		direction: sign < 0 ? "down" : sign > 0 ? "up" : "flat"
	};
}
var series$3;
function init_read() {
	return (init_read = __esmMin((() => {
		init_portfolio();
		series$3 = Object.freeze({
			nasdaq: "NASDAQCOM",
			sp500: "SP500",
			dowjones: "DJIA"
		});
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/krRead.ts
function record(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
function decimal(v) {
	return typeof v === "string" && v.length <= 32 && /^-?(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(v);
}
function readKrIndexSnapshot(value, id) {
	if (!Object.hasOwn(ids, id) || !record(value) || value.schema !== "personal-npay-index-v1" || !Array.isArray(value.items) || value.items.length > 3) return null;
	const candidates = value.items.filter((r) => record(r) && r.id === id);
	if (candidates.length !== 1) return null;
	const row = candidates[0];
	if (!record(row) || row.symbol !== ids[id][0] || row.name !== ids[id][1] || row.source !== source$1 || row.sourceTimeField !== "localTradedAt" || row.marketState !== "CLOSE" || row.delayRaw !== 0 || row.delaySeconds !== null || !isObservationDate(row.date) || !isUTCReceivedAt(row.receivedAt) || typeof row.sourceAt !== "string" || !/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d\+09:00$/.test(row.sourceAt) || row.date !== row.sourceAt.slice(0, 10) || Date.parse(row.sourceAt) > Date.parse(row.receivedAt) || !decimal(row.value) || compareDecimalStrings(row.value, "0") <= 0 || !decimal(row.change) || !decimal(row.percent) || typeof row.rawSha256 !== "string" || !/^[a-f0-9]{64}$/.test(row.rawSha256)) return null;
	const pct = compareDecimalStrings(row.percent, "0");
	if (pct !== 0 && pct !== compareDecimalStrings(row.change, "0")) return null;
	return Object.freeze({
		value: row.value,
		change: row.change,
		percent: row.percent,
		date: row.date,
		sourceAt: row.sourceAt,
		receivedAt: row.receivedAt,
		source: source$1
	});
}
var ids, source$1;
function init_krRead() {
	return (init_krRead = __esmMin((() => {
		init_portfolio();
		ids = Object.freeze({
			kospi: ["KOSPI", "코스피"],
			kosdaq: ["KOSDAQ", "코스닥"],
			kospi200: ["KPI200", "코스피 200"]
		});
		source$1 = "https://polling.finance.naver.com/api/realtime/domestic/index/KOSPI,KOSDAQ,KPI200";
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/soxRead.ts
function readSoxSnapshot(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
	const row = value;
	if (row.schema !== "personal-sox-last-v1" || row.identity !== "PHLX Semiconductor Sector Index (SOX)" || row.source !== "https://indexes.nasdaq.com/Index/Overview/SOX" || row.priceType !== "publisher-last-date-only" || row.marketState !== null || row.delay !== null || row.exactSourceTime !== null || !isObservationDate(row.date) || !isUTCReceivedAt(row.receivedAt) || row.date > row.receivedAt.slice(0, 10) || row.sourceDateText !== row.date.slice(5, 7) + "/" + row.date.slice(8, 10) + "/" + row.date.slice(0, 4) || typeof row.value !== "string" || row.value.length > 32 || !/^(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.value) || Number(row.value) <= 0 || typeof row.rawSha256 !== "string" || !/^[a-f0-9]{64}$/.test(row.rawSha256)) return null;
	return Object.freeze({
		value: row.value,
		date: row.date,
		receivedAt: row.receivedAt,
		source: row.source
	});
}
function init_soxRead() {
	return (init_soxRead = __esmMin((() => {})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/history-data.json
var items;
function init_history_data() {
	return (init_history_data = __esmMin((() => {
		items = [
			{
				"id": "nasdaq",
				"series": "NASDAQCOM",
				"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=NASDAQCOM",
				"receivedAt": "2026-11-22T05:54:41.128303+00:00",
				"rawSha256": "cdeaae283d51e56967d2af102bb8621fae0a43df95513991e892495050ba053f",
				"observations": [
					{
						"date": "2025-11-19",
						"close": "22564.230"
					},
					{
						"date": "2025-11-20",
						"close": "22078.050"
					},
					{
						"date": "2025-11-21",
						"close": "22273.080"
					},
					{
						"date": "2025-11-24",
						"close": "22872.010"
					},
					{
						"date": "2025-11-25",
						"close": "23025.590"
					},
					{
						"date": "2025-11-26",
						"close": "23214.690"
					},
					{
						"date": "2025-11-27",
						"close": null
					},
					{
						"date": "2025-11-28",
						"close": "23365.690"
					},
					{
						"date": "2025-12-01",
						"close": "23275.920"
					},
					{
						"date": "2025-12-02",
						"close": "23413.670"
					},
					{
						"date": "2025-12-03",
						"close": "23454.090"
					},
					{
						"date": "2025-12-04",
						"close": "23505.140"
					},
					{
						"date": "2025-12-05",
						"close": "23578.130"
					},
					{
						"date": "2025-12-08",
						"close": "23545.900"
					},
					{
						"date": "2025-12-09",
						"close": "23576.490"
					},
					{
						"date": "2025-12-10",
						"close": "23654.160"
					},
					{
						"date": "2025-12-11",
						"close": "23593.860"
					},
					{
						"date": "2025-12-12",
						"close": "23195.170"
					},
					{
						"date": "2025-12-15",
						"close": "23057.410"
					},
					{
						"date": "2025-12-16",
						"close": "23111.460"
					},
					{
						"date": "2025-12-17",
						"close": "22693.320"
					},
					{
						"date": "2025-12-18",
						"close": "23006.360"
					},
					{
						"date": "2025-12-19",
						"close": "23307.620"
					},
					{
						"date": "2025-12-22",
						"close": "23428.830"
					},
					{
						"date": "2025-12-23",
						"close": "23561.840"
					},
					{
						"date": "2025-12-24",
						"close": "23613.310"
					},
					{
						"date": "2025-12-25",
						"close": null
					},
					{
						"date": "2025-12-26",
						"close": "23593.100"
					},
					{
						"date": "2025-12-29",
						"close": "23474.350"
					},
					{
						"date": "2025-12-30",
						"close": "23419.080"
					},
					{
						"date": "2025-12-31",
						"close": "23241.990"
					},
					{
						"date": "2026-01-01",
						"close": null
					},
					{
						"date": "2026-01-02",
						"close": "23235.630"
					},
					{
						"date": "2026-01-05",
						"close": "23395.820"
					},
					{
						"date": "2026-01-06",
						"close": "23547.170"
					},
					{
						"date": "2026-01-07",
						"close": "23584.270"
					},
					{
						"date": "2026-01-08",
						"close": "23480.020"
					},
					{
						"date": "2026-01-09",
						"close": "23671.350"
					},
					{
						"date": "2026-01-12",
						"close": "23733.900"
					},
					{
						"date": "2026-01-13",
						"close": "23709.870"
					},
					{
						"date": "2026-01-14",
						"close": "23471.750"
					},
					{
						"date": "2026-01-15",
						"close": "23530.020"
					},
					{
						"date": "2026-01-16",
						"close": "23515.390"
					},
					{
						"date": "2026-01-19",
						"close": null
					},
					{
						"date": "2026-01-20",
						"close": "22954.320"
					},
					{
						"date": "2026-01-21",
						"close": "23224.820"
					},
					{
						"date": "2026-01-22",
						"close": "23436.020"
					},
					{
						"date": "2026-01-23",
						"close": "23501.240"
					},
					{
						"date": "2026-01-26",
						"close": "23601.360"
					},
					{
						"date": "2026-01-27",
						"close": "23817.100"
					},
					{
						"date": "2026-01-28",
						"close": "23857.450"
					},
					{
						"date": "2026-01-29",
						"close": "23685.120"
					},
					{
						"date": "2026-01-30",
						"close": "23461.820"
					},
					{
						"date": "2026-02-02",
						"close": "23592.110"
					},
					{
						"date": "2026-02-03",
						"close": "23255.190"
					},
					{
						"date": "2026-02-04",
						"close": "22904.580"
					},
					{
						"date": "2026-02-05",
						"close": "22540.590"
					},
					{
						"date": "2026-02-06",
						"close": "23031.210"
					},
					{
						"date": "2026-02-09",
						"close": "23238.670"
					},
					{
						"date": "2026-02-10",
						"close": "23102.470"
					},
					{
						"date": "2026-02-11",
						"close": "23066.470"
					},
					{
						"date": "2026-02-12",
						"close": "22597.150"
					},
					{
						"date": "2026-02-13",
						"close": "22546.670"
					},
					{
						"date": "2026-02-16",
						"close": null
					},
					{
						"date": "2026-02-17",
						"close": "22578.380"
					},
					{
						"date": "2026-02-18",
						"close": "22753.630"
					},
					{
						"date": "2026-02-19",
						"close": "22682.730"
					},
					{
						"date": "2026-02-20",
						"close": "22886.070"
					},
					{
						"date": "2026-02-23",
						"close": "22627.270"
					},
					{
						"date": "2026-02-24",
						"close": "22863.680"
					},
					{
						"date": "2026-02-25",
						"close": "23152.080"
					},
					{
						"date": "2026-02-26",
						"close": "22878.380"
					},
					{
						"date": "2026-02-27",
						"close": "22668.210"
					},
					{
						"date": "2026-03-02",
						"close": "22748.860"
					},
					{
						"date": "2026-03-03",
						"close": "22516.690"
					},
					{
						"date": "2026-03-04",
						"close": "22807.480"
					},
					{
						"date": "2026-03-05",
						"close": "22748.990"
					},
					{
						"date": "2026-03-06",
						"close": "22387.680"
					},
					{
						"date": "2026-03-09",
						"close": "22695.950"
					},
					{
						"date": "2026-03-10",
						"close": "22697.100"
					},
					{
						"date": "2026-03-11",
						"close": "22716.130"
					},
					{
						"date": "2026-03-12",
						"close": "22311.980"
					},
					{
						"date": "2026-03-13",
						"close": "22105.360"
					},
					{
						"date": "2026-03-16",
						"close": "22374.180"
					},
					{
						"date": "2026-03-17",
						"close": "22479.530"
					},
					{
						"date": "2026-03-18",
						"close": "22152.420"
					},
					{
						"date": "2026-03-19",
						"close": "22090.690"
					},
					{
						"date": "2026-03-20",
						"close": "21647.610"
					},
					{
						"date": "2026-03-23",
						"close": "21946.760"
					},
					{
						"date": "2026-03-24",
						"close": "21761.890"
					},
					{
						"date": "2026-03-25",
						"close": "21929.830"
					},
					{
						"date": "2026-03-26",
						"close": "21408.080"
					},
					{
						"date": "2026-03-27",
						"close": "20948.360"
					},
					{
						"date": "2026-03-30",
						"close": "20794.640"
					},
					{
						"date": "2026-03-31",
						"close": "21590.630"
					},
					{
						"date": "2026-04-01",
						"close": "21840.950"
					},
					{
						"date": "2026-04-02",
						"close": "21879.180"
					},
					{
						"date": "2026-04-03",
						"close": null
					},
					{
						"date": "2026-04-06",
						"close": "21996.340"
					},
					{
						"date": "2026-04-07",
						"close": "22017.850"
					},
					{
						"date": "2026-04-08",
						"close": "22635.000"
					},
					{
						"date": "2026-04-09",
						"close": "22822.420"
					},
					{
						"date": "2026-04-10",
						"close": "22902.890"
					},
					{
						"date": "2026-04-13",
						"close": "23183.740"
					},
					{
						"date": "2026-04-14",
						"close": "23639.080"
					},
					{
						"date": "2026-04-15",
						"close": "24016.020"
					},
					{
						"date": "2026-04-16",
						"close": "24102.700"
					},
					{
						"date": "2026-04-17",
						"close": "24468.480"
					},
					{
						"date": "2026-04-20",
						"close": "24404.390"
					},
					{
						"date": "2026-04-21",
						"close": "24259.960"
					},
					{
						"date": "2026-04-22",
						"close": "24657.570"
					},
					{
						"date": "2026-04-23",
						"close": "24438.500"
					},
					{
						"date": "2026-04-24",
						"close": "24836.600"
					},
					{
						"date": "2026-04-27",
						"close": "24887.100"
					},
					{
						"date": "2026-04-28",
						"close": "24663.800"
					},
					{
						"date": "2026-04-29",
						"close": "24673.240"
					},
					{
						"date": "2026-04-30",
						"close": "24892.310"
					},
					{
						"date": "2026-05-01",
						"close": "25114.440"
					},
					{
						"date": "2026-05-04",
						"close": "25067.800"
					},
					{
						"date": "2026-05-05",
						"close": "25326.130"
					},
					{
						"date": "2026-05-06",
						"close": "25838.940"
					},
					{
						"date": "2026-05-07",
						"close": "25806.200"
					},
					{
						"date": "2026-05-08",
						"close": "26247.080"
					},
					{
						"date": "2026-05-11",
						"close": "26274.130"
					},
					{
						"date": "2026-05-12",
						"close": "26088.200"
					},
					{
						"date": "2026-05-13",
						"close": "26402.340"
					},
					{
						"date": "2026-05-14",
						"close": "26635.220"
					},
					{
						"date": "2026-05-15",
						"close": "26225.140"
					},
					{
						"date": "2026-05-18",
						"close": "26090.730"
					},
					{
						"date": "2026-05-19",
						"close": "25870.710"
					},
					{
						"date": "2026-05-20",
						"close": "26270.360"
					},
					{
						"date": "2026-05-21",
						"close": "26293.100"
					},
					{
						"date": "2026-05-22",
						"close": "26343.970"
					},
					{
						"date": "2026-05-25",
						"close": null
					},
					{
						"date": "2026-05-26",
						"close": "26656.180"
					},
					{
						"date": "2026-05-27",
						"close": "26674.730"
					},
					{
						"date": "2026-05-28",
						"close": "26917.470"
					},
					{
						"date": "2026-05-29",
						"close": "26972.620"
					},
					{
						"date": "2026-06-01",
						"close": "27086.810"
					},
					{
						"date": "2026-06-02",
						"close": "27093.900"
					},
					{
						"date": "2026-06-03",
						"close": "26853.980"
					},
					{
						"date": "2026-06-04",
						"close": "26830.960"
					},
					{
						"date": "2026-06-05",
						"close": "25709.430"
					},
					{
						"date": "2026-06-08",
						"close": "25929.660"
					},
					{
						"date": "2026-06-09",
						"close": "25678.820"
					},
					{
						"date": "2026-06-10",
						"close": "25169.500"
					},
					{
						"date": "2026-06-11",
						"close": "25809.660"
					},
					{
						"date": "2026-06-12",
						"close": "25888.840"
					},
					{
						"date": "2026-06-15",
						"close": "26683.940"
					},
					{
						"date": "2026-06-16",
						"close": "26376.340"
					},
					{
						"date": "2026-06-17",
						"close": "26021.660"
					},
					{
						"date": "2026-06-18",
						"close": "26517.930"
					},
					{
						"date": "2026-06-19",
						"close": null
					},
					{
						"date": "2026-06-22",
						"close": "26166.600"
					},
					{
						"date": "2026-06-23",
						"close": "25587.040"
					},
					{
						"date": "2026-06-24",
						"close": "25476.640"
					},
					{
						"date": "2026-06-25",
						"close": "25358.600"
					},
					{
						"date": "2026-06-26",
						"close": "25297.620"
					},
					{
						"date": "2026-06-29",
						"close": "25820.140"
					},
					{
						"date": "2026-06-30",
						"close": "26213.720"
					},
					{
						"date": "2026-07-01",
						"close": "26040.030"
					},
					{
						"date": "2026-07-02",
						"close": "25832.670"
					},
					{
						"date": "2026-07-03",
						"close": null
					},
					{
						"date": "2026-07-06",
						"close": "26121.160"
					},
					{
						"date": "2026-07-07",
						"close": "25818.690"
					},
					{
						"date": "2026-07-08",
						"close": "25870.650"
					},
					{
						"date": "2026-07-09",
						"close": "26206.890"
					},
					{
						"date": "2026-07-10",
						"close": "26281.610"
					},
					{
						"date": "2026-07-13",
						"close": "25873.180"
					},
					{
						"date": "2026-07-14",
						"close": "26107.010"
					},
					{
						"date": "2026-07-15",
						"close": "26269.230"
					},
					{
						"date": "2026-07-16",
						"close": "25881.950"
					},
					{
						"date": "2026-07-17",
						"close": "25520.240"
					},
					{
						"date": "2026-07-20",
						"close": "25508.070"
					},
					{
						"date": "2026-07-21",
						"close": "25837.210"
					},
					{
						"date": "2026-07-22",
						"close": "25690.900"
					},
					{
						"date": "2026-07-23",
						"close": "25137.690"
					},
					{
						"date": "2026-07-24",
						"close": "24975.820"
					},
					{
						"date": "2026-07-27",
						"close": "24932.080"
					},
					{
						"date": "2026-07-28",
						"close": "24876.910"
					},
					{
						"date": "2026-07-29",
						"close": "24442.940"
					},
					{
						"date": "2026-07-30",
						"close": "25122.180"
					},
					{
						"date": "2026-07-31",
						"close": "25373.850"
					},
					{
						"date": "2026-08-03",
						"close": "25913.900"
					},
					{
						"date": "2026-08-04",
						"close": "26584.990"
					},
					{
						"date": "2026-08-05",
						"close": "26363.440"
					},
					{
						"date": "2026-08-06",
						"close": "26348.350"
					},
					{
						"date": "2026-08-07",
						"close": "26690.620"
					},
					{
						"date": "2026-08-10",
						"close": "26605.360"
					},
					{
						"date": "2026-08-11",
						"close": "26445.450"
					},
					{
						"date": "2026-08-12",
						"close": "26588.490"
					},
					{
						"date": "2026-08-13",
						"close": "26803.030"
					},
					{
						"date": "2026-08-14",
						"close": "26729.160"
					},
					{
						"date": "2026-08-17",
						"close": "26644.910"
					},
					{
						"date": "2026-08-18",
						"close": "26289.710"
					},
					{
						"date": "2026-08-19",
						"close": "26331.090"
					},
					{
						"date": "2026-08-20",
						"close": "26067.170"
					},
					{
						"date": "2026-08-21",
						"close": "26180.450"
					},
					{
						"date": "2026-08-24",
						"close": "25980.190"
					},
					{
						"date": "2026-08-25",
						"close": "26151.300"
					},
					{
						"date": "2026-08-26",
						"close": "26130.200"
					},
					{
						"date": "2026-08-27",
						"close": "26541.350"
					},
					{
						"date": "2026-08-28",
						"close": "26402.420"
					},
					{
						"date": "2026-08-31",
						"close": "26370.890"
					},
					{
						"date": "2026-09-01",
						"close": "26099.770"
					},
					{
						"date": "2026-09-02",
						"close": "26217.830"
					},
					{
						"date": "2026-09-03",
						"close": "26584.060"
					},
					{
						"date": "2026-09-04",
						"close": "26506.990"
					},
					{
						"date": "2026-09-08",
						"close": "26421.410"
					},
					{
						"date": "2026-09-09",
						"close": "26253.340"
					},
					{
						"date": "2026-09-10",
						"close": "26081.720"
					},
					{
						"date": "2026-09-11",
						"close": "26333.040"
					},
					{
						"date": "2026-09-14",
						"close": "26186.410"
					},
					{
						"date": "2026-09-15",
						"close": "25981.570"
					},
					{
						"date": "2026-09-16",
						"close": "25978.420"
					},
					{
						"date": "2026-09-17",
						"close": "26418.300"
					},
					{
						"date": "2026-09-18",
						"close": "26522.550"
					},
					{
						"date": "2026-09-21",
						"close": "27122.090"
					},
					{
						"date": "2026-09-22",
						"close": "27244.280"
					},
					{
						"date": "2026-09-23",
						"close": "26936.040"
					},
					{
						"date": "2026-09-24",
						"close": "26939.370"
					},
					{
						"date": "2026-09-25",
						"close": "27068.720"
					},
					{
						"date": "2026-09-28",
						"close": "26820.380"
					},
					{
						"date": "2026-09-29",
						"close": "26797.540"
					},
					{
						"date": "2026-09-30",
						"close": "26861.060"
					},
					{
						"date": "2026-10-01",
						"close": "26871.600"
					},
					{
						"date": "2026-10-02",
						"close": "27190.860"
					},
					{
						"date": "2026-10-05",
						"close": "27477.310"
					},
					{
						"date": "2026-10-06",
						"close": "27599.890"
					},
					{
						"date": "2026-10-07",
						"close": "27538.690"
					},
					{
						"date": "2026-10-08",
						"close": "27193.340"
					},
					{
						"date": "2026-10-09",
						"close": "27366.170"
					},
					{
						"date": "2026-10-12",
						"close": "27245.900"
					},
					{
						"date": "2026-10-13",
						"close": "27204.380"
					},
					{
						"date": "2026-10-14",
						"close": "26692.870"
					},
					{
						"date": "2026-10-15",
						"close": "26713.030"
					},
					{
						"date": "2026-10-16",
						"close": "26140.030"
					},
					{
						"date": "2026-10-19",
						"close": "26430.890"
					},
					{
						"date": "2026-10-20",
						"close": "26424.820"
					},
					{
						"date": "2026-10-21",
						"close": "26702.860"
					},
					{
						"date": "2026-10-22",
						"close": "26008.860"
					},
					{
						"date": "2026-10-23",
						"close": "25955.340"
					},
					{
						"date": "2026-10-26",
						"close": "26169.380"
					},
					{
						"date": "2026-10-27",
						"close": "26477.810"
					},
					{
						"date": "2026-10-28",
						"close": "26549.850"
					},
					{
						"date": "2026-10-29",
						"close": "26184.720"
					},
					{
						"date": "2026-10-30",
						"close": "25437.000"
					},
					{
						"date": "2026-11-02",
						"close": "25164.360"
					},
					{
						"date": "2026-11-03",
						"close": "25372.010"
					},
					{
						"date": "2026-11-04",
						"close": "25736.510"
					},
					{
						"date": "2026-11-05",
						"close": "24315.000"
					},
					{
						"date": "2026-11-06",
						"close": "24579.420"
					},
					{
						"date": "2026-11-09",
						"close": "25253.140"
					},
					{
						"date": "2026-11-10",
						"close": "25065.870"
					},
					{
						"date": "2026-11-11",
						"close": "25466.190"
					},
					{
						"date": "2026-11-12",
						"close": "25366.090"
					},
					{
						"date": "2026-11-13",
						"close": "25136.270"
					},
					{
						"date": "2026-11-16",
						"close": "24509.760"
					},
					{
						"date": "2026-11-17",
						"close": "24328.380"
					},
					{
						"date": "2026-11-18",
						"close": "24429.880"
					},
					{
						"date": "2026-11-19",
						"close": "23879.200"
					}
				]
			},
			{
				"id": "sp500",
				"series": "SP500",
				"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500",
				"receivedAt": "2026-11-22T05:54:41.181011+00:00",
				"rawSha256": "956d4a10a289d499f89029d6f7fb72cf5d48ca709c414e71a52f0a2076f82242",
				"observations": [
					{
						"date": "2025-11-19",
						"close": "6642.16"
					},
					{
						"date": "2025-11-20",
						"close": "6538.76"
					},
					{
						"date": "2025-11-21",
						"close": "6602.99"
					},
					{
						"date": "2025-11-24",
						"close": "6705.12"
					},
					{
						"date": "2025-11-25",
						"close": "6765.88"
					},
					{
						"date": "2025-11-26",
						"close": "6812.61"
					},
					{
						"date": "2025-11-27",
						"close": null
					},
					{
						"date": "2025-11-28",
						"close": "6849.09"
					},
					{
						"date": "2025-12-01",
						"close": "6812.63"
					},
					{
						"date": "2025-12-02",
						"close": "6829.37"
					},
					{
						"date": "2025-12-03",
						"close": "6849.72"
					},
					{
						"date": "2025-12-04",
						"close": "6857.12"
					},
					{
						"date": "2025-12-05",
						"close": "6870.40"
					},
					{
						"date": "2025-12-08",
						"close": "6846.51"
					},
					{
						"date": "2025-12-09",
						"close": "6840.51"
					},
					{
						"date": "2025-12-10",
						"close": "6886.68"
					},
					{
						"date": "2025-12-11",
						"close": "6901.00"
					},
					{
						"date": "2025-12-12",
						"close": "6827.41"
					},
					{
						"date": "2025-12-15",
						"close": "6816.51"
					},
					{
						"date": "2025-12-16",
						"close": "6800.26"
					},
					{
						"date": "2025-12-17",
						"close": "6721.43"
					},
					{
						"date": "2025-12-18",
						"close": "6774.76"
					},
					{
						"date": "2025-12-19",
						"close": "6834.50"
					},
					{
						"date": "2025-12-22",
						"close": "6878.49"
					},
					{
						"date": "2025-12-23",
						"close": "6909.79"
					},
					{
						"date": "2025-12-24",
						"close": "6932.05"
					},
					{
						"date": "2025-12-25",
						"close": null
					},
					{
						"date": "2025-12-26",
						"close": "6929.94"
					},
					{
						"date": "2025-12-29",
						"close": "6905.74"
					},
					{
						"date": "2025-12-30",
						"close": "6896.24"
					},
					{
						"date": "2025-12-31",
						"close": "6845.50"
					},
					{
						"date": "2026-01-01",
						"close": null
					},
					{
						"date": "2026-01-02",
						"close": "6858.47"
					},
					{
						"date": "2026-01-05",
						"close": "6902.05"
					},
					{
						"date": "2026-01-06",
						"close": "6944.82"
					},
					{
						"date": "2026-01-07",
						"close": "6920.93"
					},
					{
						"date": "2026-01-08",
						"close": "6921.46"
					},
					{
						"date": "2026-01-09",
						"close": "6966.28"
					},
					{
						"date": "2026-01-12",
						"close": "6977.27"
					},
					{
						"date": "2026-01-13",
						"close": "6963.74"
					},
					{
						"date": "2026-01-14",
						"close": "6926.60"
					},
					{
						"date": "2026-01-15",
						"close": "6944.47"
					},
					{
						"date": "2026-01-16",
						"close": "6940.01"
					},
					{
						"date": "2026-01-19",
						"close": null
					},
					{
						"date": "2026-01-20",
						"close": "6796.86"
					},
					{
						"date": "2026-01-21",
						"close": "6875.62"
					},
					{
						"date": "2026-01-22",
						"close": "6913.35"
					},
					{
						"date": "2026-01-23",
						"close": "6915.61"
					},
					{
						"date": "2026-01-26",
						"close": "6950.23"
					},
					{
						"date": "2026-01-27",
						"close": "6978.60"
					},
					{
						"date": "2026-01-28",
						"close": "6978.03"
					},
					{
						"date": "2026-01-29",
						"close": "6969.01"
					},
					{
						"date": "2026-01-30",
						"close": "6939.03"
					},
					{
						"date": "2026-02-02",
						"close": "6976.44"
					},
					{
						"date": "2026-02-03",
						"close": "6917.81"
					},
					{
						"date": "2026-02-04",
						"close": "6882.72"
					},
					{
						"date": "2026-02-05",
						"close": "6798.40"
					},
					{
						"date": "2026-02-06",
						"close": "6932.30"
					},
					{
						"date": "2026-02-09",
						"close": "6964.82"
					},
					{
						"date": "2026-02-10",
						"close": "6941.81"
					},
					{
						"date": "2026-02-11",
						"close": "6941.47"
					},
					{
						"date": "2026-02-12",
						"close": "6832.76"
					},
					{
						"date": "2026-02-13",
						"close": "6836.17"
					},
					{
						"date": "2026-02-16",
						"close": null
					},
					{
						"date": "2026-02-17",
						"close": "6843.22"
					},
					{
						"date": "2026-02-18",
						"close": "6881.31"
					},
					{
						"date": "2026-02-19",
						"close": "6861.89"
					},
					{
						"date": "2026-02-20",
						"close": "6909.51"
					},
					{
						"date": "2026-02-23",
						"close": "6837.75"
					},
					{
						"date": "2026-02-24",
						"close": "6890.07"
					},
					{
						"date": "2026-02-25",
						"close": "6946.13"
					},
					{
						"date": "2026-02-26",
						"close": "6908.86"
					},
					{
						"date": "2026-02-27",
						"close": "6878.88"
					},
					{
						"date": "2026-03-02",
						"close": "6881.62"
					},
					{
						"date": "2026-03-03",
						"close": "6816.63"
					},
					{
						"date": "2026-03-04",
						"close": "6869.50"
					},
					{
						"date": "2026-03-05",
						"close": "6830.71"
					},
					{
						"date": "2026-03-06",
						"close": "6740.02"
					},
					{
						"date": "2026-03-09",
						"close": "6795.99"
					},
					{
						"date": "2026-03-10",
						"close": "6781.48"
					},
					{
						"date": "2026-03-11",
						"close": "6775.80"
					},
					{
						"date": "2026-03-12",
						"close": "6672.62"
					},
					{
						"date": "2026-03-13",
						"close": "6632.19"
					},
					{
						"date": "2026-03-16",
						"close": "6699.38"
					},
					{
						"date": "2026-03-17",
						"close": "6716.09"
					},
					{
						"date": "2026-03-18",
						"close": "6624.70"
					},
					{
						"date": "2026-03-19",
						"close": "6606.49"
					},
					{
						"date": "2026-03-20",
						"close": "6506.48"
					},
					{
						"date": "2026-03-23",
						"close": "6581.00"
					},
					{
						"date": "2026-03-24",
						"close": "6556.37"
					},
					{
						"date": "2026-03-25",
						"close": "6591.90"
					},
					{
						"date": "2026-03-26",
						"close": "6477.16"
					},
					{
						"date": "2026-03-27",
						"close": "6368.85"
					},
					{
						"date": "2026-03-30",
						"close": "6343.72"
					},
					{
						"date": "2026-03-31",
						"close": "6528.52"
					},
					{
						"date": "2026-04-01",
						"close": "6575.32"
					},
					{
						"date": "2026-04-02",
						"close": "6582.69"
					},
					{
						"date": "2026-04-03",
						"close": null
					},
					{
						"date": "2026-04-06",
						"close": "6611.83"
					},
					{
						"date": "2026-04-07",
						"close": "6616.85"
					},
					{
						"date": "2026-04-08",
						"close": "6782.81"
					},
					{
						"date": "2026-04-09",
						"close": "6824.66"
					},
					{
						"date": "2026-04-10",
						"close": "6816.89"
					},
					{
						"date": "2026-04-13",
						"close": "6886.24"
					},
					{
						"date": "2026-04-14",
						"close": "6967.38"
					},
					{
						"date": "2026-04-15",
						"close": "7022.95"
					},
					{
						"date": "2026-04-16",
						"close": "7041.28"
					},
					{
						"date": "2026-04-17",
						"close": "7126.06"
					},
					{
						"date": "2026-04-20",
						"close": "7109.14"
					},
					{
						"date": "2026-04-21",
						"close": "7064.01"
					},
					{
						"date": "2026-04-22",
						"close": "7137.90"
					},
					{
						"date": "2026-04-23",
						"close": "7108.40"
					},
					{
						"date": "2026-04-24",
						"close": "7165.08"
					},
					{
						"date": "2026-04-27",
						"close": "7173.91"
					},
					{
						"date": "2026-04-28",
						"close": "7138.80"
					},
					{
						"date": "2026-04-29",
						"close": "7135.95"
					},
					{
						"date": "2026-04-30",
						"close": "7209.01"
					},
					{
						"date": "2026-05-01",
						"close": "7230.12"
					},
					{
						"date": "2026-05-04",
						"close": "7200.75"
					},
					{
						"date": "2026-05-05",
						"close": "7259.22"
					},
					{
						"date": "2026-05-06",
						"close": "7365.12"
					},
					{
						"date": "2026-05-07",
						"close": "7337.11"
					},
					{
						"date": "2026-05-08",
						"close": "7398.93"
					},
					{
						"date": "2026-05-11",
						"close": "7412.84"
					},
					{
						"date": "2026-05-12",
						"close": "7400.96"
					},
					{
						"date": "2026-05-13",
						"close": "7444.25"
					},
					{
						"date": "2026-05-14",
						"close": "7501.24"
					},
					{
						"date": "2026-05-15",
						"close": "7408.50"
					},
					{
						"date": "2026-05-18",
						"close": "7403.05"
					},
					{
						"date": "2026-05-19",
						"close": "7353.61"
					},
					{
						"date": "2026-05-20",
						"close": "7432.97"
					},
					{
						"date": "2026-05-21",
						"close": "7445.72"
					},
					{
						"date": "2026-05-22",
						"close": "7473.47"
					},
					{
						"date": "2026-05-25",
						"close": null
					},
					{
						"date": "2026-05-26",
						"close": "7519.12"
					},
					{
						"date": "2026-05-27",
						"close": "7520.36"
					},
					{
						"date": "2026-05-28",
						"close": "7563.63"
					},
					{
						"date": "2026-05-29",
						"close": "7580.06"
					},
					{
						"date": "2026-06-01",
						"close": "7599.96"
					},
					{
						"date": "2026-06-02",
						"close": "7609.78"
					},
					{
						"date": "2026-06-03",
						"close": "7553.68"
					},
					{
						"date": "2026-06-04",
						"close": "7584.31"
					},
					{
						"date": "2026-06-05",
						"close": "7383.74"
					},
					{
						"date": "2026-06-08",
						"close": "7405.73"
					},
					{
						"date": "2026-06-09",
						"close": "7386.65"
					},
					{
						"date": "2026-06-10",
						"close": "7266.99"
					},
					{
						"date": "2026-06-11",
						"close": "7394.30"
					},
					{
						"date": "2026-06-12",
						"close": "7431.46"
					},
					{
						"date": "2026-06-15",
						"close": "7554.29"
					},
					{
						"date": "2026-06-16",
						"close": "7511.35"
					},
					{
						"date": "2026-06-17",
						"close": "7420.10"
					},
					{
						"date": "2026-06-18",
						"close": "7500.58"
					},
					{
						"date": "2026-06-19",
						"close": null
					},
					{
						"date": "2026-06-22",
						"close": "7472.79"
					},
					{
						"date": "2026-06-23",
						"close": "7365.46"
					},
					{
						"date": "2026-06-24",
						"close": "7358.22"
					},
					{
						"date": "2026-06-25",
						"close": "7357.49"
					},
					{
						"date": "2026-06-26",
						"close": "7354.02"
					},
					{
						"date": "2026-06-29",
						"close": "7440.43"
					},
					{
						"date": "2026-06-30",
						"close": "7499.36"
					},
					{
						"date": "2026-07-01",
						"close": "7483.23"
					},
					{
						"date": "2026-07-02",
						"close": "7483.24"
					},
					{
						"date": "2026-07-03",
						"close": null
					},
					{
						"date": "2026-07-06",
						"close": "7537.43"
					},
					{
						"date": "2026-07-07",
						"close": "7503.85"
					},
					{
						"date": "2026-07-08",
						"close": "7482.71"
					},
					{
						"date": "2026-07-09",
						"close": "7543.64"
					},
					{
						"date": "2026-07-10",
						"close": "7575.39"
					},
					{
						"date": "2026-07-13",
						"close": "7515.34"
					},
					{
						"date": "2026-07-14",
						"close": "7543.59"
					},
					{
						"date": "2026-07-15",
						"close": "7572.40"
					},
					{
						"date": "2026-07-16",
						"close": "7533.77"
					},
					{
						"date": "2026-07-17",
						"close": "7457.69"
					},
					{
						"date": "2026-07-20",
						"close": "7443.28"
					},
					{
						"date": "2026-07-21",
						"close": "7509.20"
					},
					{
						"date": "2026-07-22",
						"close": "7498.96"
					},
					{
						"date": "2026-07-23",
						"close": "7408.30"
					},
					{
						"date": "2026-07-24",
						"close": "7411.98"
					},
					{
						"date": "2026-07-27",
						"close": "7413.18"
					},
					{
						"date": "2026-07-28",
						"close": "7428.78"
					},
					{
						"date": "2026-07-29",
						"close": "7316.15"
					},
					{
						"date": "2026-07-30",
						"close": "7437.63"
					},
					{
						"date": "2026-07-31",
						"close": "7489.72"
					},
					{
						"date": "2026-08-03",
						"close": "7600.50"
					},
					{
						"date": "2026-08-04",
						"close": "7736.52"
					},
					{
						"date": "2026-08-05",
						"close": "7723.55"
					},
					{
						"date": "2026-08-06",
						"close": "7709.96"
					},
					{
						"date": "2026-08-07",
						"close": "7757.64"
					},
					{
						"date": "2026-08-10",
						"close": "7753.11"
					},
					{
						"date": "2026-08-11",
						"close": "7728.20"
					},
					{
						"date": "2026-08-12",
						"close": "7748.50"
					},
					{
						"date": "2026-08-13",
						"close": "7798.99"
					},
					{
						"date": "2026-08-14",
						"close": "7785.76"
					},
					{
						"date": "2026-08-17",
						"close": "7745.06"
					},
					{
						"date": "2026-08-18",
						"close": "7691.76"
					},
					{
						"date": "2026-08-19",
						"close": "7707.98"
					},
					{
						"date": "2026-08-20",
						"close": "7641.16"
					},
					{
						"date": "2026-08-21",
						"close": "7674.37"
					},
					{
						"date": "2026-08-24",
						"close": "7652.86"
					},
					{
						"date": "2026-08-25",
						"close": "7677.28"
					},
					{
						"date": "2026-08-26",
						"close": "7675.70"
					},
					{
						"date": "2026-08-27",
						"close": "7730.99"
					},
					{
						"date": "2026-08-28",
						"close": "7711.76"
					},
					{
						"date": "2026-08-31",
						"close": "7686.14"
					},
					{
						"date": "2026-09-01",
						"close": "7631.47"
					},
					{
						"date": "2026-09-02",
						"close": "7666.60"
					},
					{
						"date": "2026-09-03",
						"close": "7747.71"
					},
					{
						"date": "2026-09-04",
						"close": "7718.60"
					},
					{
						"date": "2026-09-07",
						"close": null
					},
					{
						"date": "2026-09-08",
						"close": "7673.52"
					},
					{
						"date": "2026-09-09",
						"close": "7636.36"
					},
					{
						"date": "2026-09-10",
						"close": "7591.70"
					},
					{
						"date": "2026-09-11",
						"close": "7656.98"
					},
					{
						"date": "2026-09-14",
						"close": "7619.98"
					},
					{
						"date": "2026-09-15",
						"close": "7585.73"
					},
					{
						"date": "2026-09-16",
						"close": "7551.81"
					},
					{
						"date": "2026-09-17",
						"close": "7637.76"
					},
					{
						"date": "2026-09-18",
						"close": "7650.50"
					},
					{
						"date": "2026-09-21",
						"close": "7764.70"
					},
					{
						"date": "2026-09-22",
						"close": "7764.64"
					},
					{
						"date": "2026-09-23",
						"close": "7706.03"
					},
					{
						"date": "2026-09-24",
						"close": "7704.13"
					},
					{
						"date": "2026-09-25",
						"close": "7743.41"
					},
					{
						"date": "2026-09-28",
						"close": "7683.69"
					},
					{
						"date": "2026-09-29",
						"close": "7670.84"
					},
					{
						"date": "2026-09-30",
						"close": "7651.54"
					},
					{
						"date": "2026-10-01",
						"close": "7666.45"
					},
					{
						"date": "2026-10-02",
						"close": "7722.72"
					},
					{
						"date": "2026-10-05",
						"close": "7773.95"
					},
					{
						"date": "2026-10-06",
						"close": "7818.93"
					},
					{
						"date": "2026-10-07",
						"close": "7801.77"
					},
					{
						"date": "2026-10-08",
						"close": "7765.36"
					},
					{
						"date": "2026-10-09",
						"close": "7811.54"
					},
					{
						"date": "2026-10-12",
						"close": "7807.24"
					},
					{
						"date": "2026-10-13",
						"close": "7805.45"
					},
					{
						"date": "2026-10-14",
						"close": "7718.94"
					},
					{
						"date": "2026-10-15",
						"close": "7744.06"
					},
					{
						"date": "2026-10-16",
						"close": "7659.44"
					},
					{
						"date": "2026-10-19",
						"close": "7690.73"
					},
					{
						"date": "2026-10-20",
						"close": "7712.57"
					},
					{
						"date": "2026-10-21",
						"close": "7757.17"
					},
					{
						"date": "2026-10-22",
						"close": "7663.43"
					},
					{
						"date": "2026-10-23",
						"close": "7623.68"
					},
					{
						"date": "2026-10-26",
						"close": "7676.77"
					},
					{
						"date": "2026-10-27",
						"close": "7722.60"
					},
					{
						"date": "2026-10-28",
						"close": "7743.98"
					},
					{
						"date": "2026-10-29",
						"close": "7720.39"
					},
					{
						"date": "2026-10-30",
						"close": "7580.07"
					},
					{
						"date": "2026-11-02",
						"close": "7541.40"
					},
					{
						"date": "2026-11-03",
						"close": "7568.92"
					},
					{
						"date": "2026-11-04",
						"close": "7688.62"
					},
					{
						"date": "2026-11-05",
						"close": "7353.73"
					},
					{
						"date": "2026-11-06",
						"close": "7376.86"
					},
					{
						"date": "2026-11-09",
						"close": "7549.94"
					},
					{
						"date": "2026-11-10",
						"close": "7520.93"
					},
					{
						"date": "2026-11-11",
						"close": "7619.38"
					},
					{
						"date": "2026-11-12",
						"close": "7592.40"
					},
					{
						"date": "2026-11-13",
						"close": "7561.67"
					},
					{
						"date": "2026-11-16",
						"close": "7416.59"
					},
					{
						"date": "2026-11-17",
						"close": "7340.53"
					},
					{
						"date": "2026-11-18",
						"close": "7323.63"
					},
					{
						"date": "2026-11-19",
						"close": "7175.83"
					}
				]
			},
			{
				"id": "dowjones",
				"series": "DJIA",
				"url": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DJIA",
				"receivedAt": "2026-11-22T05:54:41.382882+00:00",
				"rawSha256": "6b352c594979792ee904eb0f7820a31e0962cb4c60671340c1a2643220d11793",
				"observations": [
					{
						"date": "2025-11-20",
						"close": "45752.26"
					},
					{
						"date": "2025-11-21",
						"close": "46245.41"
					},
					{
						"date": "2025-11-24",
						"close": "46448.27"
					},
					{
						"date": "2025-11-25",
						"close": "47112.45"
					},
					{
						"date": "2025-11-26",
						"close": "47427.12"
					},
					{
						"date": "2025-11-27",
						"close": null
					},
					{
						"date": "2025-11-28",
						"close": "47716.42"
					},
					{
						"date": "2025-12-01",
						"close": "47289.33"
					},
					{
						"date": "2025-12-02",
						"close": "47474.46"
					},
					{
						"date": "2025-12-03",
						"close": "47882.90"
					},
					{
						"date": "2025-12-04",
						"close": "47850.94"
					},
					{
						"date": "2025-12-05",
						"close": "47954.99"
					},
					{
						"date": "2025-12-08",
						"close": "47739.32"
					},
					{
						"date": "2025-12-09",
						"close": "47560.29"
					},
					{
						"date": "2025-12-10",
						"close": "48057.75"
					},
					{
						"date": "2025-12-11",
						"close": "48704.01"
					},
					{
						"date": "2025-12-12",
						"close": "48458.05"
					},
					{
						"date": "2025-12-15",
						"close": "48416.56"
					},
					{
						"date": "2025-12-16",
						"close": "48114.26"
					},
					{
						"date": "2025-12-17",
						"close": "47885.97"
					},
					{
						"date": "2025-12-18",
						"close": "47951.85"
					},
					{
						"date": "2025-12-19",
						"close": "48134.89"
					},
					{
						"date": "2025-12-22",
						"close": "48362.68"
					},
					{
						"date": "2025-12-23",
						"close": "48442.41"
					},
					{
						"date": "2025-12-24",
						"close": "48731.16"
					},
					{
						"date": "2025-12-25",
						"close": null
					},
					{
						"date": "2025-12-26",
						"close": "48710.97"
					},
					{
						"date": "2025-12-29",
						"close": "48461.93"
					},
					{
						"date": "2025-12-30",
						"close": "48367.06"
					},
					{
						"date": "2025-12-31",
						"close": "48063.29"
					},
					{
						"date": "2026-01-01",
						"close": null
					},
					{
						"date": "2026-01-02",
						"close": "48382.39"
					},
					{
						"date": "2026-01-05",
						"close": "48977.18"
					},
					{
						"date": "2026-01-06",
						"close": "49462.08"
					},
					{
						"date": "2026-01-07",
						"close": "48996.08"
					},
					{
						"date": "2026-01-08",
						"close": "49266.11"
					},
					{
						"date": "2026-01-09",
						"close": "49504.07"
					},
					{
						"date": "2026-01-12",
						"close": "49590.20"
					},
					{
						"date": "2026-01-13",
						"close": "49191.99"
					},
					{
						"date": "2026-01-14",
						"close": "49149.63"
					},
					{
						"date": "2026-01-15",
						"close": "49442.44"
					},
					{
						"date": "2026-01-16",
						"close": "49359.33"
					},
					{
						"date": "2026-01-19",
						"close": null
					},
					{
						"date": "2026-01-20",
						"close": "48488.59"
					},
					{
						"date": "2026-01-21",
						"close": "49077.23"
					},
					{
						"date": "2026-01-22",
						"close": "49384.01"
					},
					{
						"date": "2026-01-23",
						"close": "49098.71"
					},
					{
						"date": "2026-01-26",
						"close": "49412.40"
					},
					{
						"date": "2026-01-27",
						"close": "49003.41"
					},
					{
						"date": "2026-01-28",
						"close": "49015.60"
					},
					{
						"date": "2026-01-29",
						"close": "49071.56"
					},
					{
						"date": "2026-01-30",
						"close": "48892.47"
					},
					{
						"date": "2026-02-02",
						"close": "49407.66"
					},
					{
						"date": "2026-02-03",
						"close": "49240.99"
					},
					{
						"date": "2026-02-04",
						"close": "49501.30"
					},
					{
						"date": "2026-02-05",
						"close": "48908.72"
					},
					{
						"date": "2026-02-06",
						"close": "50115.67"
					},
					{
						"date": "2026-02-09",
						"close": "50135.87"
					},
					{
						"date": "2026-02-10",
						"close": "50188.14"
					},
					{
						"date": "2026-02-11",
						"close": "50121.40"
					},
					{
						"date": "2026-02-12",
						"close": "49451.98"
					},
					{
						"date": "2026-02-13",
						"close": "49500.93"
					},
					{
						"date": "2026-02-16",
						"close": null
					},
					{
						"date": "2026-02-17",
						"close": "49533.19"
					},
					{
						"date": "2026-02-18",
						"close": "49662.66"
					},
					{
						"date": "2026-02-19",
						"close": "49395.16"
					},
					{
						"date": "2026-02-20",
						"close": "49625.97"
					},
					{
						"date": "2026-02-23",
						"close": "48804.06"
					},
					{
						"date": "2026-02-24",
						"close": "49174.50"
					},
					{
						"date": "2026-02-25",
						"close": "49482.15"
					},
					{
						"date": "2026-02-26",
						"close": "49499.20"
					},
					{
						"date": "2026-02-27",
						"close": "48977.92"
					},
					{
						"date": "2026-03-02",
						"close": "48904.78"
					},
					{
						"date": "2026-03-03",
						"close": "48501.27"
					},
					{
						"date": "2026-03-04",
						"close": "48739.41"
					},
					{
						"date": "2026-03-05",
						"close": "47954.74"
					},
					{
						"date": "2026-03-06",
						"close": "47501.55"
					},
					{
						"date": "2026-03-09",
						"close": "47740.80"
					},
					{
						"date": "2026-03-10",
						"close": "47706.51"
					},
					{
						"date": "2026-03-11",
						"close": "47417.27"
					},
					{
						"date": "2026-03-12",
						"close": "46677.85"
					},
					{
						"date": "2026-03-13",
						"close": "46558.47"
					},
					{
						"date": "2026-03-16",
						"close": "46946.41"
					},
					{
						"date": "2026-03-17",
						"close": "46993.26"
					},
					{
						"date": "2026-03-18",
						"close": "46225.15"
					},
					{
						"date": "2026-03-19",
						"close": "46021.43"
					},
					{
						"date": "2026-03-20",
						"close": "45577.47"
					},
					{
						"date": "2026-03-23",
						"close": "46208.47"
					},
					{
						"date": "2026-03-24",
						"close": "46124.06"
					},
					{
						"date": "2026-03-25",
						"close": "46429.49"
					},
					{
						"date": "2026-03-26",
						"close": "45960.11"
					},
					{
						"date": "2026-03-27",
						"close": "45166.64"
					},
					{
						"date": "2026-03-30",
						"close": "45216.14"
					},
					{
						"date": "2026-03-31",
						"close": "46341.51"
					},
					{
						"date": "2026-04-01",
						"close": "46565.74"
					},
					{
						"date": "2026-04-02",
						"close": "46504.67"
					},
					{
						"date": "2026-04-03",
						"close": null
					},
					{
						"date": "2026-04-06",
						"close": "46669.88"
					},
					{
						"date": "2026-04-07",
						"close": "46584.46"
					},
					{
						"date": "2026-04-08",
						"close": "47909.92"
					},
					{
						"date": "2026-04-09",
						"close": "48185.80"
					},
					{
						"date": "2026-04-10",
						"close": "47916.57"
					},
					{
						"date": "2026-04-13",
						"close": "48218.25"
					},
					{
						"date": "2026-04-14",
						"close": "48535.99"
					},
					{
						"date": "2026-04-15",
						"close": "48463.72"
					},
					{
						"date": "2026-04-16",
						"close": "48578.72"
					},
					{
						"date": "2026-04-17",
						"close": "49447.43"
					},
					{
						"date": "2026-04-20",
						"close": "49442.56"
					},
					{
						"date": "2026-04-21",
						"close": "49149.38"
					},
					{
						"date": "2026-04-22",
						"close": "49490.03"
					},
					{
						"date": "2026-04-23",
						"close": "49310.32"
					},
					{
						"date": "2026-04-24",
						"close": "49230.71"
					},
					{
						"date": "2026-04-27",
						"close": "49167.79"
					},
					{
						"date": "2026-04-28",
						"close": "49141.93"
					},
					{
						"date": "2026-04-29",
						"close": "48861.81"
					},
					{
						"date": "2026-04-30",
						"close": "49652.14"
					},
					{
						"date": "2026-05-01",
						"close": "49499.27"
					},
					{
						"date": "2026-05-04",
						"close": "48941.90"
					},
					{
						"date": "2026-05-05",
						"close": "49298.25"
					},
					{
						"date": "2026-05-06",
						"close": "49910.59"
					},
					{
						"date": "2026-05-07",
						"close": "49596.97"
					},
					{
						"date": "2026-05-08",
						"close": "49609.16"
					},
					{
						"date": "2026-05-11",
						"close": "49704.47"
					},
					{
						"date": "2026-05-12",
						"close": "49760.56"
					},
					{
						"date": "2026-05-13",
						"close": "49693.20"
					},
					{
						"date": "2026-05-14",
						"close": "50063.46"
					},
					{
						"date": "2026-05-15",
						"close": "49526.17"
					},
					{
						"date": "2026-05-18",
						"close": "49686.12"
					},
					{
						"date": "2026-05-19",
						"close": "49363.88"
					},
					{
						"date": "2026-05-20",
						"close": "50009.35"
					},
					{
						"date": "2026-05-21",
						"close": "50285.66"
					},
					{
						"date": "2026-05-22",
						"close": "50579.70"
					},
					{
						"date": "2026-05-25",
						"close": null
					},
					{
						"date": "2026-05-26",
						"close": "50461.68"
					},
					{
						"date": "2026-05-27",
						"close": "50644.28"
					},
					{
						"date": "2026-05-28",
						"close": "50668.97"
					},
					{
						"date": "2026-05-29",
						"close": "51032.46"
					},
					{
						"date": "2026-06-01",
						"close": "51078.88"
					},
					{
						"date": "2026-06-02",
						"close": "51307.79"
					},
					{
						"date": "2026-06-03",
						"close": "50687.07"
					},
					{
						"date": "2026-06-04",
						"close": "51561.93"
					},
					{
						"date": "2026-06-05",
						"close": "50866.78"
					},
					{
						"date": "2026-06-08",
						"close": "50786.01"
					},
					{
						"date": "2026-06-09",
						"close": "50872.11"
					},
					{
						"date": "2026-06-10",
						"close": "49918.78"
					},
					{
						"date": "2026-06-11",
						"close": "50848.75"
					},
					{
						"date": "2026-06-12",
						"close": "51202.26"
					},
					{
						"date": "2026-06-15",
						"close": "51671.03"
					},
					{
						"date": "2026-06-16",
						"close": "51999.67"
					},
					{
						"date": "2026-06-17",
						"close": "51492.55"
					},
					{
						"date": "2026-06-18",
						"close": "51564.70"
					},
					{
						"date": "2026-06-19",
						"close": null
					},
					{
						"date": "2026-06-22",
						"close": "51712.71"
					},
					{
						"date": "2026-06-23",
						"close": "51666.84"
					},
					{
						"date": "2026-06-24",
						"close": "51848.90"
					},
					{
						"date": "2026-06-25",
						"close": "51920.62"
					},
					{
						"date": "2026-06-26",
						"close": "51876.11"
					},
					{
						"date": "2026-06-29",
						"close": "52182.74"
					},
					{
						"date": "2026-06-30",
						"close": "52319.20"
					},
					{
						"date": "2026-07-01",
						"close": "52305.24"
					},
					{
						"date": "2026-07-02",
						"close": "52900.07"
					},
					{
						"date": "2026-07-03",
						"close": null
					},
					{
						"date": "2026-07-06",
						"close": "53055.91"
					},
					{
						"date": "2026-07-07",
						"close": "52925.15"
					},
					{
						"date": "2026-07-08",
						"close": "52348.39"
					},
					{
						"date": "2026-07-09",
						"close": "52487.41"
					},
					{
						"date": "2026-07-10",
						"close": "52637.01"
					},
					{
						"date": "2026-07-13",
						"close": "52498.64"
					},
					{
						"date": "2026-07-14",
						"close": "52508.27"
					},
					{
						"date": "2026-07-15",
						"close": "52658.64"
					},
					{
						"date": "2026-07-16",
						"close": "52552.97"
					},
					{
						"date": "2026-07-17",
						"close": "52146.42"
					},
					{
						"date": "2026-07-20",
						"close": "51839.26"
					},
					{
						"date": "2026-07-21",
						"close": "52224.64"
					},
					{
						"date": "2026-07-22",
						"close": "52218.58"
					},
					{
						"date": "2026-07-23",
						"close": "51711.65"
					},
					{
						"date": "2026-07-24",
						"close": "51947.25"
					},
					{
						"date": "2026-07-27",
						"close": "52210.08"
					},
					{
						"date": "2026-07-28",
						"close": "52747.32"
					},
					{
						"date": "2026-07-29",
						"close": "51594.14"
					},
					{
						"date": "2026-07-30",
						"close": "52208.06"
					},
					{
						"date": "2026-07-31",
						"close": "52485.03"
					},
					{
						"date": "2026-08-03",
						"close": "53178.41"
					},
					{
						"date": "2026-08-04",
						"close": "54085.88"
					},
					{
						"date": "2026-08-05",
						"close": "54349.12"
					},
					{
						"date": "2026-08-06",
						"close": "53885.10"
					},
					{
						"date": "2026-08-07",
						"close": "54036.93"
					},
					{
						"date": "2026-08-10",
						"close": "53975.98"
					},
					{
						"date": "2026-08-11",
						"close": "53791.85"
					},
					{
						"date": "2026-08-12",
						"close": "53770.27"
					},
					{
						"date": "2026-08-13",
						"close": "53839.99"
					},
					{
						"date": "2026-08-14",
						"close": "53732.41"
					},
					{
						"date": "2026-08-17",
						"close": "53459.78"
					},
					{
						"date": "2026-08-18",
						"close": "53343.40"
					},
					{
						"date": "2026-08-19",
						"close": "53463.05"
					},
					{
						"date": "2026-08-20",
						"close": "52759.21"
					},
					{
						"date": "2026-08-21",
						"close": "53277.01"
					},
					{
						"date": "2026-08-24",
						"close": "53417.16"
					},
					{
						"date": "2026-08-25",
						"close": "53577.40"
					},
					{
						"date": "2026-08-26",
						"close": "53463.88"
					},
					{
						"date": "2026-08-27",
						"close": "53569.44"
					},
					{
						"date": "2026-08-28",
						"close": "53559.99"
					},
					{
						"date": "2026-08-31",
						"close": "53185.90"
					},
					{
						"date": "2026-09-01",
						"close": "52766.88"
					},
					{
						"date": "2026-09-02",
						"close": "53061.95"
					},
					{
						"date": "2026-09-03",
						"close": "53686.11"
					},
					{
						"date": "2026-09-04",
						"close": "53414.25"
					},
					{
						"date": "2026-09-07",
						"close": null
					},
					{
						"date": "2026-09-08",
						"close": "52786.07"
					},
					{
						"date": "2026-09-09",
						"close": "52380.66"
					},
					{
						"date": "2026-09-10",
						"close": "52064.10"
					},
					{
						"date": "2026-09-11",
						"close": "52573.29"
					},
					{
						"date": "2026-09-14",
						"close": "52421.20"
					},
					{
						"date": "2026-09-15",
						"close": "52093.11"
					},
					{
						"date": "2026-09-16",
						"close": "51461.90"
					},
					{
						"date": "2026-09-17",
						"close": "51778.04"
					},
					{
						"date": "2026-09-18",
						"close": "51682.64"
					},
					{
						"date": "2026-09-21",
						"close": "52048.83"
					},
					{
						"date": "2026-09-22",
						"close": "51863.69"
					},
					{
						"date": "2026-09-23",
						"close": "51511.59"
					},
					{
						"date": "2026-09-24",
						"close": "51349.98"
					},
					{
						"date": "2026-09-25",
						"close": "51828.62"
					},
					{
						"date": "2026-09-28",
						"close": "51481.51"
					},
					{
						"date": "2026-09-29",
						"close": "51349.92"
					},
					{
						"date": "2026-09-30",
						"close": "50906.05"
					},
					{
						"date": "2026-10-01",
						"close": "50926.56"
					},
					{
						"date": "2026-10-02",
						"close": "51176.96"
					},
					{
						"date": "2026-10-05",
						"close": "51267.90"
					},
					{
						"date": "2026-10-06",
						"close": "51521.28"
					},
					{
						"date": "2026-10-07",
						"close": "51179.87"
					},
					{
						"date": "2026-10-08",
						"close": "51231.64"
					},
					{
						"date": "2026-10-09",
						"close": "51654.95"
					},
					{
						"date": "2026-10-12",
						"close": "51850.55"
					},
					{
						"date": "2026-10-13",
						"close": "51670.10"
					},
					{
						"date": "2026-10-14",
						"close": "51621.48"
					},
					{
						"date": "2026-10-15",
						"close": "52177.69"
					},
					{
						"date": "2026-10-16",
						"close": "52002.41"
					},
					{
						"date": "2026-10-19",
						"close": "51966.03"
					},
					{
						"date": "2026-10-20",
						"close": "52495.88"
					},
					{
						"date": "2026-10-21",
						"close": "52856.09"
					},
					{
						"date": "2026-10-22",
						"close": "52867.98"
					},
					{
						"date": "2026-10-23",
						"close": "52215.16"
					},
					{
						"date": "2026-10-26",
						"close": "52361.58"
					},
					{
						"date": "2026-10-27",
						"close": "52377.57"
					},
					{
						"date": "2026-10-28",
						"close": "52475.10"
					},
					{
						"date": "2026-10-29",
						"close": "52342.56"
					},
					{
						"date": "2026-10-30",
						"close": "51770.31"
					},
					{
						"date": "2026-11-02",
						"close": "51983.98"
					},
					{
						"date": "2026-11-03",
						"close": "51786.72"
					},
					{
						"date": "2026-11-04",
						"close": "53356.12"
					},
					{
						"date": "2026-11-05",
						"close": "51523.06"
					},
					{
						"date": "2026-11-06",
						"close": "51285.73"
					},
					{
						"date": "2026-11-09",
						"close": "52389.75"
					},
					{
						"date": "2026-11-10",
						"close": "52231.89"
					},
					{
						"date": "2026-11-11",
						"close": "52486.49"
					},
					{
						"date": "2026-11-12",
						"close": "52297.09"
					},
					{
						"date": "2026-11-13",
						"close": "52347.55"
					},
					{
						"date": "2026-11-16",
						"close": "51608.17"
					},
					{
						"date": "2026-11-17",
						"close": "50759.42"
					},
					{
						"date": "2026-11-18",
						"close": "50198.17"
					},
					{
						"date": "2026-11-19",
						"close": "49097.06"
					},
					{
						"date": "2026-11-20",
						"close": "48147.33"
					}
				]
			}
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/sox-history-data.json
var sox_history_data_default;
function init_sox_history_data() {
	return (init_sox_history_data = __esmMin((() => {
		sox_history_data_default = {
			id: "sox",
			series: "NASDAQSOX",
			url: "https://fred.stlouisfed.org/series/NASDAQSOX",
			receivedAt: "2026-11-22T07:18:09.451572+00:00",
			rawSha256: "1150f37bfeb05e589a563f5758215d5e14a14dae4da3de0361c316566e49add0",
			observations: [
				{
					"date": "2025-11-19",
					"close": "6670.03"
				},
				{
					"date": "2025-11-20",
					"close": "6352.07"
				},
				{
					"date": "2025-11-21",
					"close": "6406.43"
				},
				{
					"date": "2025-11-24",
					"close": "6703.20"
				},
				{
					"date": "2025-11-25",
					"close": "6714.18"
				},
				{
					"date": "2025-11-26",
					"close": "6899.46"
				},
				{
					"date": "2025-11-27",
					"close": null
				},
				{
					"date": "2025-11-28",
					"close": "7025.15"
				},
				{
					"date": "2025-12-01",
					"close": "7020.53"
				},
				{
					"date": "2025-12-02",
					"close": "7149.47"
				},
				{
					"date": "2025-12-03",
					"close": "7280.51"
				},
				{
					"date": "2025-12-04",
					"close": "7215.97"
				},
				{
					"date": "2025-12-05",
					"close": "7294.84"
				},
				{
					"date": "2025-12-08",
					"close": "7375.22"
				},
				{
					"date": "2025-12-09",
					"close": "7372.51"
				},
				{
					"date": "2025-12-10",
					"close": "7467.49"
				},
				{
					"date": "2025-12-11",
					"close": "7411.48"
				},
				{
					"date": "2025-12-12",
					"close": "7033.57"
				},
				{
					"date": "2025-12-15",
					"close": "6990.41"
				},
				{
					"date": "2025-12-16",
					"close": "6958.44"
				},
				{
					"date": "2025-12-17",
					"close": "6695.31"
				},
				{
					"date": "2025-12-18",
					"close": "6863.63"
				},
				{
					"date": "2025-12-19",
					"close": "7067.86"
				},
				{
					"date": "2025-12-22",
					"close": "7145.57"
				},
				{
					"date": "2025-12-23",
					"close": "7184.54"
				},
				{
					"date": "2025-12-24",
					"close": "7204.37"
				},
				{
					"date": "2025-12-25",
					"close": null
				},
				{
					"date": "2025-12-26",
					"close": "7207.64"
				},
				{
					"date": "2025-12-29",
					"close": "7178.27"
				},
				{
					"date": "2025-12-30",
					"close": "7169.10"
				},
				{
					"date": "2025-12-31",
					"close": "7083.13"
				},
				{
					"date": "2026-01-01",
					"close": null
				},
				{
					"date": "2026-01-02",
					"close": "7367.47"
				},
				{
					"date": "2026-01-05",
					"close": "7446.45"
				},
				{
					"date": "2026-01-06",
					"close": "7650.93"
				},
				{
					"date": "2026-01-07",
					"close": "7574.87"
				},
				{
					"date": "2026-01-08",
					"close": "7436.10"
				},
				{
					"date": "2026-01-09",
					"close": "7638.78"
				},
				{
					"date": "2026-01-12",
					"close": "7674.84"
				},
				{
					"date": "2026-01-13",
					"close": "7747.99"
				},
				{
					"date": "2026-01-14",
					"close": "7701.47"
				},
				{
					"date": "2026-01-15",
					"close": "7837.30"
				},
				{
					"date": "2026-01-16",
					"close": "7927.41"
				},
				{
					"date": "2026-01-19",
					"close": null
				},
				{
					"date": "2026-01-20",
					"close": "7794.19"
				},
				{
					"date": "2026-01-21",
					"close": "8042.07"
				},
				{
					"date": "2026-01-22",
					"close": "8055.17"
				},
				{
					"date": "2026-01-23",
					"close": "7957.93"
				},
				{
					"date": "2026-01-26",
					"close": "7927.04"
				},
				{
					"date": "2026-01-27",
					"close": "8117.18"
				},
				{
					"date": "2026-01-28",
					"close": "8306.74"
				},
				{
					"date": "2026-01-29",
					"close": "8320.39"
				},
				{
					"date": "2026-01-30",
					"close": "7998.47"
				},
				{
					"date": "2026-02-02",
					"close": "8134.49"
				},
				{
					"date": "2026-02-03",
					"close": "7966.33"
				},
				{
					"date": "2026-02-04",
					"close": "7619.16"
				},
				{
					"date": "2026-02-05",
					"close": "7614.64"
				},
				{
					"date": "2026-02-06",
					"close": "8048.62"
				},
				{
					"date": "2026-02-09",
					"close": "8162.58"
				},
				{
					"date": "2026-02-10",
					"close": "8107.13"
				},
				{
					"date": "2026-02-11",
					"close": "8291.86"
				},
				{
					"date": "2026-02-12",
					"close": "8084.70"
				},
				{
					"date": "2026-02-13",
					"close": "8137.86"
				},
				{
					"date": "2026-02-16",
					"close": null
				},
				{
					"date": "2026-02-17",
					"close": "8136.04"
				},
				{
					"date": "2026-02-18",
					"close": "8214.35"
				},
				{
					"date": "2026-02-19",
					"close": "8173.30"
				},
				{
					"date": "2026-02-20",
					"close": "8260.41"
				},
				{
					"date": "2026-02-23",
					"close": "8213.46"
				},
				{
					"date": "2026-02-24",
					"close": "8332.34"
				},
				{
					"date": "2026-02-25",
					"close": "8467.43"
				},
				{
					"date": "2026-02-26",
					"close": "8197.26"
				},
				{
					"date": "2026-02-27",
					"close": "8098.37"
				},
				{
					"date": "2026-03-02",
					"close": "8137.36"
				},
				{
					"date": "2026-03-03",
					"close": "7764.88"
				},
				{
					"date": "2026-03-04",
					"close": "7914.48"
				},
				{
					"date": "2026-03-05",
					"close": "7821.76"
				},
				{
					"date": "2026-03-06",
					"close": "7514.74"
				},
				{
					"date": "2026-03-09",
					"close": "7810.40"
				},
				{
					"date": "2026-03-10",
					"close": "7865.12"
				},
				{
					"date": "2026-03-11",
					"close": "7914.56"
				},
				{
					"date": "2026-03-12",
					"close": "7643.17"
				},
				{
					"date": "2026-03-13",
					"close": "7646.64"
				},
				{
					"date": "2026-03-16",
					"close": "7796.24"
				},
				{
					"date": "2026-03-17",
					"close": "7836.83"
				},
				{
					"date": "2026-03-18",
					"close": "7795.13"
				},
				{
					"date": "2026-03-19",
					"close": "7863.30"
				},
				{
					"date": "2026-03-20",
					"close": "7670.61"
				},
				{
					"date": "2026-03-23",
					"close": "7773.13"
				},
				{
					"date": "2026-03-24",
					"close": "7872.71"
				},
				{
					"date": "2026-03-25",
					"close": "7967.74"
				},
				{
					"date": "2026-03-26",
					"close": "7585.87"
				},
				{
					"date": "2026-03-27",
					"close": "7457.67"
				},
				{
					"date": "2026-03-30",
					"close": "7142.33"
				},
				{
					"date": "2026-03-31",
					"close": "7588.20"
				},
				{
					"date": "2026-04-01",
					"close": "7802.31"
				},
				{
					"date": "2026-04-02",
					"close": "7833.39"
				},
				{
					"date": "2026-04-03",
					"close": null
				},
				{
					"date": "2026-04-06",
					"close": "7916.10"
				},
				{
					"date": "2026-04-07",
					"close": "8003.87"
				},
				{
					"date": "2026-04-08",
					"close": "8510.92"
				},
				{
					"date": "2026-04-09",
					"close": "8689.53"
				},
				{
					"date": "2026-04-10",
					"close": "8889.83"
				},
				{
					"date": "2026-04-13",
					"close": "9039.52"
				},
				{
					"date": "2026-04-14",
					"close": "9224.12"
				},
				{
					"date": "2026-04-15",
					"close": "9239.29"
				},
				{
					"date": "2026-04-16",
					"close": "9329.35"
				},
				{
					"date": "2026-04-17",
					"close": "9555.88"
				},
				{
					"date": "2026-04-20",
					"close": "9599.21"
				},
				{
					"date": "2026-04-21",
					"close": "9647.21"
				},
				{
					"date": "2026-04-22",
					"close": "9909.27"
				},
				{
					"date": "2026-04-23",
					"close": "10078.57"
				},
				{
					"date": "2026-04-24",
					"close": "10513.66"
				},
				{
					"date": "2026-04-27",
					"close": "10408.04"
				},
				{
					"date": "2026-04-28",
					"close": "10035.58"
				},
				{
					"date": "2026-04-29",
					"close": "10271.30"
				},
				{
					"date": "2026-04-30",
					"close": "10503.70"
				},
				{
					"date": "2026-05-01",
					"close": "10595.34"
				},
				{
					"date": "2026-05-04",
					"close": "10534.66"
				},
				{
					"date": "2026-05-05",
					"close": "10980.58"
				},
				{
					"date": "2026-05-06",
					"close": "11472.75"
				},
				{
					"date": "2026-05-07",
					"close": "11160.99"
				},
				{
					"date": "2026-05-08",
					"close": "11775.50"
				},
				{
					"date": "2026-05-11",
					"close": "12081.04"
				},
				{
					"date": "2026-05-12",
					"close": "11717.26"
				},
				{
					"date": "2026-05-13",
					"close": "12017.98"
				},
				{
					"date": "2026-05-14",
					"close": "12073.78"
				},
				{
					"date": "2026-05-15",
					"close": "11588.46"
				},
				{
					"date": "2026-05-18",
					"close": "11302.52"
				},
				{
					"date": "2026-05-19",
					"close": "11305.50"
				},
				{
					"date": "2026-05-20",
					"close": "11813.29"
				},
				{
					"date": "2026-05-21",
					"close": "11964.09"
				},
				{
					"date": "2026-05-22",
					"close": "12202.54"
				},
				{
					"date": "2026-05-25",
					"close": null
				},
				{
					"date": "2026-05-26",
					"close": "12876.91"
				},
				{
					"date": "2026-05-27",
					"close": "12702.19"
				},
				{
					"date": "2026-05-28",
					"close": "12829.14"
				},
				{
					"date": "2026-05-29",
					"close": "12829.38"
				},
				{
					"date": "2026-06-01",
					"close": "12965.65"
				},
				{
					"date": "2026-06-02",
					"close": "13726.27"
				},
				{
					"date": "2026-06-03",
					"close": "13916.96"
				},
				{
					"date": "2026-06-04",
					"close": "13617.49"
				},
				{
					"date": "2026-06-05",
					"close": "12220.76"
				},
				{
					"date": "2026-06-08",
					"close": "12906.69"
				},
				{
					"date": "2026-06-09",
					"close": "12657.81"
				},
				{
					"date": "2026-06-10",
					"close": "12206.46"
				},
				{
					"date": "2026-06-11",
					"close": "13171.44"
				},
				{
					"date": "2026-06-12",
					"close": "13371.47"
				},
				{
					"date": "2026-06-15",
					"close": "14099.62"
				},
				{
					"date": "2026-06-16",
					"close": "13294.22"
				},
				{
					"date": "2026-06-17",
					"close": "13477.07"
				},
				{
					"date": "2026-06-18",
					"close": "14341.78"
				},
				{
					"date": "2026-06-19",
					"close": null
				},
				{
					"date": "2026-06-22",
					"close": "14634.72"
				},
				{
					"date": "2026-06-23",
					"close": "13482.51"
				},
				{
					"date": "2026-06-24",
					"close": "13458.19"
				},
				{
					"date": "2026-06-25",
					"close": "13940.87"
				},
				{
					"date": "2026-06-26",
					"close": "13203.57"
				},
				{
					"date": "2026-06-29",
					"close": "13709.66"
				},
				{
					"date": "2026-06-30",
					"close": "14246.96"
				},
				{
					"date": "2026-07-01",
					"close": "13353.28"
				},
				{
					"date": "2026-07-02",
					"close": "12626.22"
				},
				{
					"date": "2026-07-03",
					"close": null
				},
				{
					"date": "2026-07-06",
					"close": "12900.14"
				},
				{
					"date": "2026-07-07",
					"close": "12300.52"
				},
				{
					"date": "2026-07-08",
					"close": "12574.97"
				},
				{
					"date": "2026-07-09",
					"close": "12960.00"
				},
				{
					"date": "2026-07-10",
					"close": "12967.16"
				},
				{
					"date": "2026-07-13",
					"close": "12347.78"
				},
				{
					"date": "2026-07-14",
					"close": "12661.93"
				},
				{
					"date": "2026-07-15",
					"close": "12398.89"
				},
				{
					"date": "2026-07-16",
					"close": "11867.50"
				},
				{
					"date": "2026-07-17",
					"close": "11673.89"
				},
				{
					"date": "2026-07-20",
					"close": "11743.85"
				},
				{
					"date": "2026-07-21",
					"close": "12356.16"
				},
				{
					"date": "2026-07-22",
					"close": "12410.66"
				},
				{
					"date": "2026-07-23",
					"close": "12343.84"
				},
				{
					"date": "2026-07-24",
					"close": "11818.89"
				},
				{
					"date": "2026-07-27",
					"close": "11554.88"
				},
				{
					"date": "2026-07-28",
					"close": "11035.68"
				},
				{
					"date": "2026-07-29",
					"close": "10447.49"
				},
				{
					"date": "2026-07-30",
					"close": "11302.99"
				},
				{
					"date": "2026-07-31",
					"close": "11311.08"
				},
				{
					"date": "2026-08-03",
					"close": "11430.35"
				},
				{
					"date": "2026-08-04",
					"close": "12179.26"
				},
				{
					"date": "2026-08-05",
					"close": "12008.88"
				},
				{
					"date": "2026-08-06",
					"close": "12048.69"
				},
				{
					"date": "2026-08-07",
					"close": "12356.79"
				},
				{
					"date": "2026-08-10",
					"close": "11993.86"
				},
				{
					"date": "2026-08-11",
					"close": "12098.47"
				},
				{
					"date": "2026-08-12",
					"close": "12399.38"
				},
				{
					"date": "2026-08-13",
					"close": "12456.00"
				},
				{
					"date": "2026-08-14",
					"close": "12417.05"
				},
				{
					"date": "2026-08-17",
					"close": "12621.00"
				},
				{
					"date": "2026-08-18",
					"close": "11992.46"
				},
				{
					"date": "2026-08-19",
					"close": "11738.23"
				},
				{
					"date": "2026-08-20",
					"close": "11800.02"
				},
				{
					"date": "2026-08-21",
					"close": "11740.37"
				},
				{
					"date": "2026-08-24",
					"close": "11423.17"
				},
				{
					"date": "2026-08-25",
					"close": "11588.04"
				},
				{
					"date": "2026-08-26",
					"close": "11611.24"
				},
				{
					"date": "2026-08-27",
					"close": "11882.17"
				},
				{
					"date": "2026-08-28",
					"close": "11469.66"
				},
				{
					"date": "2026-08-31",
					"close": "11535.05"
				},
				{
					"date": "2026-09-01",
					"close": "11288.61"
				},
				{
					"date": "2026-09-02",
					"close": "11339.25"
				},
				{
					"date": "2026-09-03",
					"close": "11352.13"
				},
				{
					"date": "2026-09-04",
					"close": "11735.26"
				},
				{
					"date": "2026-09-07",
					"close": null
				},
				{
					"date": "2026-09-08",
					"close": "11887.87"
				},
				{
					"date": "2026-09-09",
					"close": "11931.32"
				},
				{
					"date": "2026-09-10",
					"close": "11614.17"
				},
				{
					"date": "2026-09-11",
					"close": "11824.00"
				},
				{
					"date": "2026-09-14",
					"close": "11131.28"
				},
				{
					"date": "2026-09-15",
					"close": "11175.55"
				},
				{
					"date": "2026-09-16",
					"close": "11246.11"
				},
				{
					"date": "2026-09-17",
					"close": "11599.49"
				},
				{
					"date": "2026-09-18",
					"close": "11921.69"
				},
				{
					"date": "2026-09-21",
					"close": "12433.17"
				},
				{
					"date": "2026-09-22",
					"close": "12689.82"
				},
				{
					"date": "2026-09-23",
					"close": "12534.27"
				},
				{
					"date": "2026-09-24",
					"close": "12492.54"
				},
				{
					"date": "2026-09-25",
					"close": "12668.93"
				},
				{
					"date": "2026-09-28",
					"close": "12465.24"
				},
				{
					"date": "2026-09-29",
					"close": "12629.16"
				},
				{
					"date": "2026-09-30",
					"close": "12628.62"
				},
				{
					"date": "2026-10-01",
					"close": "12829.00"
				},
				{
					"date": "2026-10-02",
					"close": "13136.67"
				},
				{
					"date": "2026-10-05",
					"close": "13172.74"
				},
				{
					"date": "2026-10-06",
					"close": "13217.82"
				},
				{
					"date": "2026-10-07",
					"close": "13066.15"
				},
				{
					"date": "2026-10-08",
					"close": "12623.71"
				},
				{
					"date": "2026-10-09",
					"close": "12572.42"
				},
				{
					"date": "2026-10-12",
					"close": "12236.79"
				},
				{
					"date": "2026-10-13",
					"close": "12208.79"
				},
				{
					"date": "2026-10-14",
					"close": "11684.38"
				},
				{
					"date": "2026-10-15",
					"close": "11581.22"
				},
				{
					"date": "2026-10-16",
					"close": "11137.29"
				},
				{
					"date": "2026-10-19",
					"close": "11316.34"
				},
				{
					"date": "2026-10-20",
					"close": "11283.81"
				},
				{
					"date": "2026-10-21",
					"close": "11505.56"
				},
				{
					"date": "2026-10-22",
					"close": "10731.98"
				},
				{
					"date": "2026-10-23",
					"close": "10779.46"
				},
				{
					"date": "2026-10-26",
					"close": "11083.47"
				},
				{
					"date": "2026-10-27",
					"close": "11482.51"
				},
				{
					"date": "2026-10-28",
					"close": "11684.00"
				},
				{
					"date": "2026-10-29",
					"close": "11518.20"
				},
				{
					"date": "2026-10-30",
					"close": "10688.80"
				},
				{
					"date": "2026-11-02",
					"close": "10328.33"
				},
				{
					"date": "2026-11-03",
					"close": "10600.40"
				},
				{
					"date": "2026-11-04",
					"close": "10268.65"
				},
				{
					"date": "2026-11-05",
					"close": "9011.14"
				},
				{
					"date": "2026-11-06",
					"close": "9390.25"
				},
				{
					"date": "2026-11-09",
					"close": "10033.93"
				},
				{
					"date": "2026-11-10",
					"close": "9998.33"
				},
				{
					"date": "2026-11-11",
					"close": "10564.11"
				},
				{
					"date": "2026-11-12",
					"close": "10506.67"
				},
				{
					"date": "2026-11-13",
					"close": "10146.32"
				},
				{
					"date": "2026-11-16",
					"close": "9610.65"
				},
				{
					"date": "2026-11-17",
					"close": "9642.88"
				},
				{
					"date": "2026-11-18",
					"close": "9652.80"
				},
				{
					"date": "2026-11-19",
					"close": "9419.72"
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/sox-history-metadata.json
var schema, series$1, identity, url, csvUrl, rawSha256, receivedAt, source, release, units, frequency, officialIndexUrl, currentSnapshotSha256, currentSnapshot, retainedRows, firstDate, lastDate, lastValueRaw, missingDates;
function init_sox_history_metadata() {
	return (init_sox_history_metadata = __esmMin((() => {
		schema = "personal-sox-history-provenance-v1";
		series$1 = "NASDAQSOX";
		identity = "PHLX Semiconductor Sector Index (SOX)";
		url = "https://fred.stlouisfed.org/series/NASDAQSOX";
		csvUrl = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=NASDAQSOX";
		rawSha256 = "1150f37bfeb05e589a563f5758215d5e14a14dae4da3de0361c316566e49add0";
		receivedAt = "2026-11-22T07:18:09.451572+00:00";
		source = "Nasdaq, Inc.";
		release = "Nasdaq Daily Index Data";
		units = "Index, Not Seasonally Adjusted";
		frequency = "Daily";
		officialIndexUrl = "https://indexes.nasdaq.com/Index/Overview/SOX";
		currentSnapshotSha256 = "892297252ab9ff225776fb6576d33ada7e3b17311cdb1a06053bbff2c3f838f4";
		currentSnapshot = {
			"schema": "personal-sox-last-v1",
			"identity": "PHLX Semiconductor Sector Index (SOX)",
			"source": "https://indexes.nasdaq.com/Index/Overview/SOX",
			"sourceDateText": "11/20/2026",
			"date": "2026-11-20",
			"value": "8408.59",
			"receivedAt": "2026-11-22T03:53:46.394119+00:00",
			"rawSha256": "8f2f9a4b787fa288444e40048508036bc3cd9b8dc29fc58af1c0b10bf91729b4",
			"priceType": "publisher-last-date-only",
			"marketState": null,
			"delay": null,
			"exactSourceTime": null
		};
		retainedRows = 262;
		firstDate = "2025-11-19";
		lastDate = "2026-11-19";
		lastValueRaw = "9419.72";
		missingDates = [
			"2025-11-27",
			"2025-12-25",
			"2026-01-01",
			"2026-01-19",
			"2026-02-16",
			"2026-04-03",
			"2026-05-25",
			"2026-06-19",
			"2026-07-03",
			"2026-09-07"
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/soxHistoryRead.ts
/** Two explicitly linked captures, NOT a shared-date close comparison or an injected history supplier. */
function readSoxIndexHistory(snapshot = sox_observation_default) {
	const quote = readSoxSnapshot(snapshot);
	if (!quote) return null;
	const current = snapshot;
	if (Object.keys(current).length !== Object.keys(sox_observation_default).length || Object.entries(sox_observation_default).some(([key, value]) => current[key] !== value) || Object.entries(currentSnapshot).some(([key, value]) => current[key] !== value)) return null;
	if (schema !== "personal-sox-history-provenance-v1" || identity !== "PHLX Semiconductor Sector Index (SOX)" || series$1 !== "NASDAQSOX" || source !== "Nasdaq, Inc." || release !== "Nasdaq Daily Index Data" || units !== "Index, Not Seasonally Adjusted" || frequency !== "Daily" || officialIndexUrl !== quote.source) return null;
	if (currentSnapshotSha256 !== "892297252ab9ff225776fb6576d33ada7e3b17311cdb1a06053bbff2c3f838f4" || csvUrl !== "https://fred.stlouisfed.org/graph/fredgraph.csv?id=NASDAQSOX" || rawSha256 !== "1150f37bfeb05e589a563f5758215d5e14a14dae4da3de0361c316566e49add0") return null;
	if (sox_history_data_default.id !== "sox" || sox_history_data_default.series !== series$1 || sox_history_data_default.url !== "https://fred.stlouisfed.org/series/NASDAQSOX" || sox_history_data_default.url !== url || sox_history_data_default.rawSha256 !== rawSha256 || sox_history_data_default.receivedAt !== receivedAt || !isUTCReceivedAt(sox_history_data_default.receivedAt) || sox_history_data_default.observations.length !== 262 || retainedRows !== 262) return null;
	let previous = "";
	const missing = [];
	for (const row of sox_history_data_default.observations) {
		if (!isObservationDate(row.date) || row.date <= previous || row.date > sox_history_data_default.receivedAt.slice(0, 10) || row.close !== null && (!/^[1-9]\d*\.\d{2}$/.test(row.close) || row.close.length > 32)) return null;
		if (row.close === null) missing.push(row.date);
		previous = row.date;
	}
	const first = sox_history_data_default.observations[0], last = sox_history_data_default.observations.at(-1);
	if (first.date !== "2025-11-19" || first.date !== firstDate || last.date !== "2026-11-19" || last.date !== lastDate || last.close !== "9419.72" || last.close !== lastValueRaw || JSON.stringify(missing) !== JSON.stringify(missingDates)) return null;
	return {
		...sox_history_data_default,
		sourceDateOnly: true,
		currentObservation: quote
	};
}
function init_soxHistoryRead() {
	return (init_soxHistoryRead = __esmMin((() => {
		init_sox_history_data();
		init_sox_history_metadata();
		init_sox_observation();
		init_soxRead();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/kr-history-data.json
var series;
function init_kr_history_data() {
	return (init_kr_history_data = __esmMin((() => {
		series = [
			{
				"id": "kospi",
				"symbol": "KOSPI",
				"provider": "Npay public index daily price",
				"sourceDateOnly": true,
				"sourceAt": null,
				"receivedAt": "2026-11-22T06:04:14.317159+00:00",
				"points": [
					{
						"date": "2026-07-27",
						"value": "6755.75",
						"displayRaw": "6,755.75"
					},
					{
						"date": "2026-07-28",
						"value": "6023.66",
						"displayRaw": "6,023.66"
					},
					{
						"date": "2026-07-29",
						"value": "5663.24",
						"displayRaw": "5,663.24"
					},
					{
						"date": "2026-07-30",
						"value": "5593.56",
						"displayRaw": "5,593.56"
					},
					{
						"date": "2026-07-31",
						"value": "6595.45",
						"displayRaw": "6,595.45"
					},
					{
						"date": "2026-08-03",
						"value": "6257.45",
						"displayRaw": "6,257.45"
					},
					{
						"date": "2026-08-04",
						"value": "6358.95",
						"displayRaw": "6,358.95"
					},
					{
						"date": "2026-08-05",
						"value": "6598.26",
						"displayRaw": "6,598.26"
					},
					{
						"date": "2026-08-06",
						"value": "6296.38",
						"displayRaw": "6,296.38"
					},
					{
						"date": "2026-08-07",
						"value": "6258.77",
						"displayRaw": "6,258.77"
					},
					{
						"date": "2026-08-10",
						"value": "6299.66",
						"displayRaw": "6,299.66"
					},
					{
						"date": "2026-08-11",
						"value": "6345.53",
						"displayRaw": "6,345.53"
					},
					{
						"date": "2026-08-12",
						"value": "6579.04",
						"displayRaw": "6,579.04"
					},
					{
						"date": "2026-08-13",
						"value": "6813.34",
						"displayRaw": "6,813.34"
					},
					{
						"date": "2026-08-14",
						"value": "6977.94",
						"displayRaw": "6,977.94"
					},
					{
						"date": "2026-08-18",
						"value": "6869.83",
						"displayRaw": "6,869.83"
					},
					{
						"date": "2026-08-19",
						"value": "6471.17",
						"displayRaw": "6,471.17"
					},
					{
						"date": "2026-08-20",
						"value": "6852.58",
						"displayRaw": "6,852.58"
					},
					{
						"date": "2026-08-21",
						"value": "6912.95",
						"displayRaw": "6,912.95"
					},
					{
						"date": "2026-08-24",
						"value": "6696.96",
						"displayRaw": "6,696.96"
					},
					{
						"date": "2026-08-25",
						"value": "6742.74",
						"displayRaw": "6,742.74"
					},
					{
						"date": "2026-08-26",
						"value": "6808.21",
						"displayRaw": "6,808.21"
					},
					{
						"date": "2026-08-27",
						"value": "6912.37",
						"displayRaw": "6,912.37"
					},
					{
						"date": "2026-08-28",
						"value": "6788.88",
						"displayRaw": "6,788.88"
					},
					{
						"date": "2026-08-31",
						"value": "6820.02",
						"displayRaw": "6,820.02"
					},
					{
						"date": "2026-09-01",
						"value": "6835.80",
						"displayRaw": "6,835.80"
					},
					{
						"date": "2026-09-02",
						"value": "6562.72",
						"displayRaw": "6,562.72"
					},
					{
						"date": "2026-09-03",
						"value": "6579.48",
						"displayRaw": "6,579.48"
					},
					{
						"date": "2026-09-04",
						"value": "6687.21",
						"displayRaw": "6,687.21"
					},
					{
						"date": "2026-09-07",
						"value": "6995.39",
						"displayRaw": "6,995.39"
					},
					{
						"date": "2026-09-08",
						"value": "6954.52",
						"displayRaw": "6,954.52"
					},
					{
						"date": "2026-09-09",
						"value": "7051.64",
						"displayRaw": "7,051.64"
					},
					{
						"date": "2026-09-10",
						"value": "7033.92",
						"displayRaw": "7,033.92"
					},
					{
						"date": "2026-09-11",
						"value": "6909.91",
						"displayRaw": "6,909.91"
					},
					{
						"date": "2026-09-14",
						"value": "6684.37",
						"displayRaw": "6,684.37"
					},
					{
						"date": "2026-09-15",
						"value": "6627.26",
						"displayRaw": "6,627.26"
					},
					{
						"date": "2026-09-16",
						"value": "6717.97",
						"displayRaw": "6,717.97"
					},
					{
						"date": "2026-09-17",
						"value": "6715.41",
						"displayRaw": "6,715.41"
					},
					{
						"date": "2026-09-18",
						"value": "6894.23",
						"displayRaw": "6,894.23"
					},
					{
						"date": "2026-09-21",
						"value": "7007.72",
						"displayRaw": "7,007.72"
					},
					{
						"date": "2026-09-22",
						"value": "7017.91",
						"displayRaw": "7,017.91"
					},
					{
						"date": "2026-09-23",
						"value": "7080.92",
						"displayRaw": "7,080.92"
					},
					{
						"date": "2026-09-28",
						"value": "6889.74",
						"displayRaw": "6,889.74"
					},
					{
						"date": "2026-09-29",
						"value": "6870.81",
						"displayRaw": "6,870.81"
					},
					{
						"date": "2026-09-30",
						"value": "6838.04",
						"displayRaw": "6,838.04"
					},
					{
						"date": "2026-10-01",
						"value": "6971.35",
						"displayRaw": "6,971.35"
					},
					{
						"date": "2026-10-02",
						"value": "7003.74",
						"displayRaw": "7,003.74"
					},
					{
						"date": "2026-10-06",
						"value": "6941.39",
						"displayRaw": "6,941.39"
					},
					{
						"date": "2026-10-07",
						"value": "6803.90",
						"displayRaw": "6,803.90"
					},
					{
						"date": "2026-10-08",
						"value": "6625.93",
						"displayRaw": "6,625.93"
					},
					{
						"date": "2026-10-12",
						"value": "6384.24",
						"displayRaw": "6,384.24"
					},
					{
						"date": "2026-10-13",
						"value": "6035.35",
						"displayRaw": "6,035.35"
					},
					{
						"date": "2026-10-14",
						"value": "6008.81",
						"displayRaw": "6,008.81"
					},
					{
						"date": "2026-10-15",
						"value": "5554.22",
						"displayRaw": "5,554.22"
					},
					{
						"date": "2026-10-16",
						"value": "5668.05",
						"displayRaw": "5,668.05"
					},
					{
						"date": "2026-10-19",
						"value": "5768.01",
						"displayRaw": "5,768.01"
					},
					{
						"date": "2026-10-20",
						"value": "5552.74",
						"displayRaw": "5,552.74"
					},
					{
						"date": "2026-10-21",
						"value": "5735.66",
						"displayRaw": "5,735.66"
					},
					{
						"date": "2026-10-22",
						"value": "5533.77",
						"displayRaw": "5,533.77"
					},
					{
						"date": "2026-10-23",
						"value": "5550.30",
						"displayRaw": "5,550.30"
					},
					{
						"date": "2026-10-26",
						"value": "5469.47",
						"displayRaw": "5,469.47"
					},
					{
						"date": "2026-10-27",
						"value": "5638.34",
						"displayRaw": "5,638.34"
					},
					{
						"date": "2026-10-28",
						"value": "6012.44",
						"displayRaw": "6,012.44"
					},
					{
						"date": "2026-10-29",
						"value": "5937.66",
						"displayRaw": "5,937.66"
					},
					{
						"date": "2026-10-30",
						"value": "5730.74",
						"displayRaw": "5,730.74"
					},
					{
						"date": "2026-11-02",
						"value": "5859.08",
						"displayRaw": "5,859.08"
					},
					{
						"date": "2026-11-03",
						"value": "5648.79",
						"displayRaw": "5,648.79"
					},
					{
						"date": "2026-11-04",
						"value": "5683.80",
						"displayRaw": "5,683.80"
					},
					{
						"date": "2026-11-05",
						"value": "5383.80",
						"displayRaw": "5,383.80"
					},
					{
						"date": "2026-11-06",
						"value": "5059.69",
						"displayRaw": "5,059.69"
					},
					{
						"date": "2026-11-09",
						"value": "5018.85",
						"displayRaw": "5,018.85"
					},
					{
						"date": "2026-11-10",
						"value": "5239.13",
						"displayRaw": "5,239.13"
					},
					{
						"date": "2026-11-11",
						"value": "5375.36",
						"displayRaw": "5,375.36"
					},
					{
						"date": "2026-11-12",
						"value": "5342.73",
						"displayRaw": "5,342.73"
					},
					{
						"date": "2026-11-13",
						"value": "5290.53",
						"displayRaw": "5,290.53"
					},
					{
						"date": "2026-11-16",
						"value": "5100.50",
						"displayRaw": "5,100.50"
					},
					{
						"date": "2026-11-17",
						"value": "4968.48",
						"displayRaw": "4,968.48"
					},
					{
						"date": "2026-11-18",
						"value": "5067.44",
						"displayRaw": "5,067.44"
					},
					{
						"date": "2026-11-19",
						"value": "5137.89",
						"displayRaw": "5,137.89"
					},
					{
						"date": "2026-11-20",
						"value": "4869.96",
						"displayRaw": "4,869.96"
					}
				],
				"sources": [
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSPI/price?page=1&pageSize=20",
						"sha256": "31d80ae753114d222a8b76748566f7ab7fbe21d5d3d26005d5f598f1fc3c2eee",
						"receivedAt": "2026-11-22T06:03:03.507676+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSPI/price?page=2&pageSize=20",
						"sha256": "9c02f8e9f6760ec39b522cfd0f5ea46bd7d0ecf680b8d694af0e5427fd51a63c",
						"receivedAt": "2026-11-22T06:04:14.215366+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSPI/price?page=3&pageSize=20",
						"sha256": "c325faf2ef23b8ae44c09ceb9cf048d6253ec316903d8a764b085b862bf3096d",
						"receivedAt": "2026-11-22T06:04:14.266902+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSPI/price?page=4&pageSize=20",
						"sha256": "94fbe08b3ae2a094508fa2b6bfc64eee04e230422b4500b884ff812fb6d17b20",
						"receivedAt": "2026-11-22T06:04:14.317159+00:00"
					}
				],
				"intraday": false,
				"unit": "index points",
				"notOfficialExchangeTimestamp": true
			},
			{
				"id": "kosdaq",
				"symbol": "KOSDAQ",
				"provider": "Npay public index daily price",
				"sourceDateOnly": true,
				"sourceAt": null,
				"receivedAt": "2026-11-22T06:04:14.518817+00:00",
				"points": [
					{
						"date": "2026-07-27",
						"value": "764.86",
						"displayRaw": "764.86"
					},
					{
						"date": "2026-07-28",
						"value": "705.85",
						"displayRaw": "705.85"
					},
					{
						"date": "2026-07-29",
						"value": "662.68",
						"displayRaw": "662.68"
					},
					{
						"date": "2026-07-30",
						"value": "644.78",
						"displayRaw": "644.78"
					},
					{
						"date": "2026-07-31",
						"value": "719.76",
						"displayRaw": "719.76"
					},
					{
						"date": "2026-08-03",
						"value": "737.35",
						"displayRaw": "737.35"
					},
					{
						"date": "2026-08-04",
						"value": "780.72",
						"displayRaw": "780.72"
					},
					{
						"date": "2026-08-05",
						"value": "799.59",
						"displayRaw": "799.59"
					},
					{
						"date": "2026-08-06",
						"value": "801.67",
						"displayRaw": "801.67"
					},
					{
						"date": "2026-08-07",
						"value": "798.81",
						"displayRaw": "798.81"
					},
					{
						"date": "2026-08-10",
						"value": "854.47",
						"displayRaw": "854.47"
					},
					{
						"date": "2026-08-11",
						"value": "857.84",
						"displayRaw": "857.84"
					},
					{
						"date": "2026-08-12",
						"value": "858.91",
						"displayRaw": "858.91"
					},
					{
						"date": "2026-08-13",
						"value": "861.37",
						"displayRaw": "861.37"
					},
					{
						"date": "2026-08-14",
						"value": "864.65",
						"displayRaw": "864.65"
					},
					{
						"date": "2026-08-18",
						"value": "834.20",
						"displayRaw": "834.20"
					},
					{
						"date": "2026-08-19",
						"value": "824.46",
						"displayRaw": "824.46"
					},
					{
						"date": "2026-08-20",
						"value": "840.89",
						"displayRaw": "840.89"
					},
					{
						"date": "2026-08-21",
						"value": "801.94",
						"displayRaw": "801.94"
					},
					{
						"date": "2026-08-24",
						"value": "813.33",
						"displayRaw": "813.33"
					},
					{
						"date": "2026-08-25",
						"value": "827.15",
						"displayRaw": "827.15"
					},
					{
						"date": "2026-08-26",
						"value": "826.87",
						"displayRaw": "826.87"
					},
					{
						"date": "2026-08-27",
						"value": "837.65",
						"displayRaw": "837.65"
					},
					{
						"date": "2026-08-28",
						"value": "838.41",
						"displayRaw": "838.41"
					},
					{
						"date": "2026-08-31",
						"value": "834.29",
						"displayRaw": "834.29"
					},
					{
						"date": "2026-09-01",
						"value": "821.25",
						"displayRaw": "821.25"
					},
					{
						"date": "2026-09-02",
						"value": "803.98",
						"displayRaw": "803.98"
					},
					{
						"date": "2026-09-03",
						"value": "790.21",
						"displayRaw": "790.21"
					},
					{
						"date": "2026-09-04",
						"value": "813.50",
						"displayRaw": "813.50"
					},
					{
						"date": "2026-09-07",
						"value": "822.19",
						"displayRaw": "822.19"
					},
					{
						"date": "2026-09-08",
						"value": "811.88",
						"displayRaw": "811.88"
					},
					{
						"date": "2026-09-09",
						"value": "830.37",
						"displayRaw": "830.37"
					},
					{
						"date": "2026-09-10",
						"value": "836.92",
						"displayRaw": "836.92"
					},
					{
						"date": "2026-09-11",
						"value": "820.64",
						"displayRaw": "820.64"
					},
					{
						"date": "2026-09-14",
						"value": "806.79",
						"displayRaw": "806.79"
					},
					{
						"date": "2026-09-15",
						"value": "812.41",
						"displayRaw": "812.41"
					},
					{
						"date": "2026-09-16",
						"value": "815.98",
						"displayRaw": "815.98"
					},
					{
						"date": "2026-09-17",
						"value": "822.18",
						"displayRaw": "822.18"
					},
					{
						"date": "2026-09-18",
						"value": "827.12",
						"displayRaw": "827.12"
					},
					{
						"date": "2026-09-21",
						"value": "836.27",
						"displayRaw": "836.27"
					},
					{
						"date": "2026-09-22",
						"value": "834.38",
						"displayRaw": "834.38"
					},
					{
						"date": "2026-09-23",
						"value": "844.48",
						"displayRaw": "844.48"
					},
					{
						"date": "2026-09-28",
						"value": "846.58",
						"displayRaw": "846.58"
					},
					{
						"date": "2026-09-29",
						"value": "849.80",
						"displayRaw": "849.80"
					},
					{
						"date": "2026-09-30",
						"value": "855.91",
						"displayRaw": "855.91"
					},
					{
						"date": "2026-10-01",
						"value": "894.29",
						"displayRaw": "894.29"
					},
					{
						"date": "2026-10-02",
						"value": "893.29",
						"displayRaw": "893.29"
					},
					{
						"date": "2026-10-06",
						"value": "919.92",
						"displayRaw": "919.92"
					},
					{
						"date": "2026-10-07",
						"value": "898.43",
						"displayRaw": "898.43"
					},
					{
						"date": "2026-10-08",
						"value": "892.27",
						"displayRaw": "892.27"
					},
					{
						"date": "2026-10-12",
						"value": "849.19",
						"displayRaw": "849.19"
					},
					{
						"date": "2026-10-13",
						"value": "837.03",
						"displayRaw": "837.03"
					},
					{
						"date": "2026-10-14",
						"value": "823.88",
						"displayRaw": "823.88"
					},
					{
						"date": "2026-10-15",
						"value": "760.82",
						"displayRaw": "760.82"
					},
					{
						"date": "2026-10-16",
						"value": "794.78",
						"displayRaw": "794.78"
					},
					{
						"date": "2026-10-19",
						"value": "808.89",
						"displayRaw": "808.89"
					},
					{
						"date": "2026-10-20",
						"value": "781.97",
						"displayRaw": "781.97"
					},
					{
						"date": "2026-10-21",
						"value": "792.76",
						"displayRaw": "792.76"
					},
					{
						"date": "2026-10-22",
						"value": "764.10",
						"displayRaw": "764.10"
					},
					{
						"date": "2026-10-23",
						"value": "751.69",
						"displayRaw": "751.69"
					},
					{
						"date": "2026-10-26",
						"value": "727.21",
						"displayRaw": "727.21"
					},
					{
						"date": "2026-10-27",
						"value": "743.83",
						"displayRaw": "743.83"
					},
					{
						"date": "2026-10-28",
						"value": "771.28",
						"displayRaw": "771.28"
					},
					{
						"date": "2026-10-29",
						"value": "753.23",
						"displayRaw": "753.23"
					},
					{
						"date": "2026-10-30",
						"value": "724.38",
						"displayRaw": "724.38"
					},
					{
						"date": "2026-11-02",
						"value": "734.36",
						"displayRaw": "734.36"
					},
					{
						"date": "2026-11-03",
						"value": "704.39",
						"displayRaw": "704.39"
					},
					{
						"date": "2026-11-04",
						"value": "714.95",
						"displayRaw": "714.95"
					},
					{
						"date": "2026-11-05",
						"value": "678.41",
						"displayRaw": "678.41"
					},
					{
						"date": "2026-11-06",
						"value": "644.27",
						"displayRaw": "644.27"
					},
					{
						"date": "2026-11-09",
						"value": "638.97",
						"displayRaw": "638.97"
					},
					{
						"date": "2026-11-10",
						"value": "667.61",
						"displayRaw": "667.61"
					},
					{
						"date": "2026-11-11",
						"value": "705.10",
						"displayRaw": "705.10"
					},
					{
						"date": "2026-11-12",
						"value": "696.53",
						"displayRaw": "696.53"
					},
					{
						"date": "2026-11-13",
						"value": "699.66",
						"displayRaw": "699.66"
					},
					{
						"date": "2026-11-16",
						"value": "665.65",
						"displayRaw": "665.65"
					},
					{
						"date": "2026-11-17",
						"value": "650.06",
						"displayRaw": "650.06"
					},
					{
						"date": "2026-11-18",
						"value": "662.81",
						"displayRaw": "662.81"
					},
					{
						"date": "2026-11-19",
						"value": "684.81",
						"displayRaw": "684.81"
					},
					{
						"date": "2026-11-20",
						"value": "645.68",
						"displayRaw": "645.68"
					}
				],
				"sources": [
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSDAQ/price?page=1&pageSize=20",
						"sha256": "342720d511ff94b9cc99d65f0ae73e613e4c08d7213104a8826572190c833f7b",
						"receivedAt": "2026-11-22T06:04:14.368809+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSDAQ/price?page=2&pageSize=20",
						"sha256": "208833765af9c900e33cd0668b0e37822bf9044959b786525c9e2de30142817c",
						"receivedAt": "2026-11-22T06:04:14.425040+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSDAQ/price?page=3&pageSize=20",
						"sha256": "60865dcd42f2eb46d63168b5dcceec21e4185a2eaae780baa246ef48169235df",
						"receivedAt": "2026-11-22T06:04:14.472922+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KOSDAQ/price?page=4&pageSize=20",
						"sha256": "57cf43676afb7bf1677bf4dee31e468e264a1d464eea0d54e3a18354229cc646",
						"receivedAt": "2026-11-22T06:04:14.518817+00:00"
					}
				],
				"intraday": false,
				"unit": "index points",
				"notOfficialExchangeTimestamp": true
			},
			{
				"id": "kospi200",
				"symbol": "KPI200",
				"provider": "Npay public index daily price",
				"sourceDateOnly": true,
				"sourceAt": null,
				"receivedAt": "2026-11-22T06:04:14.735612+00:00",
				"points": [
					{
						"date": "2026-07-27",
						"value": "1069.22",
						"displayRaw": "1,069.22"
					},
					{
						"date": "2026-07-28",
						"value": "945.69",
						"displayRaw": "945.69"
					},
					{
						"date": "2026-07-29",
						"value": "887.20",
						"displayRaw": "887.20"
					},
					{
						"date": "2026-07-30",
						"value": "872.49",
						"displayRaw": "872.49"
					},
					{
						"date": "2026-07-31",
						"value": "1046.81",
						"displayRaw": "1,046.81"
					},
					{
						"date": "2026-08-03",
						"value": "986.72",
						"displayRaw": "986.72"
					},
					{
						"date": "2026-08-04",
						"value": "1000.03",
						"displayRaw": "1,000.03"
					},
					{
						"date": "2026-08-05",
						"value": "1038.59",
						"displayRaw": "1,038.59"
					},
					{
						"date": "2026-08-06",
						"value": "982.92",
						"displayRaw": "982.92"
					},
					{
						"date": "2026-08-07",
						"value": "974.73",
						"displayRaw": "974.73"
					},
					{
						"date": "2026-08-10",
						"value": "977.84",
						"displayRaw": "977.84"
					},
					{
						"date": "2026-08-11",
						"value": "987.40",
						"displayRaw": "987.40"
					},
					{
						"date": "2026-08-12",
						"value": "1029.43",
						"displayRaw": "1,029.43"
					},
					{
						"date": "2026-08-13",
						"value": "1071.24",
						"displayRaw": "1,071.24"
					},
					{
						"date": "2026-08-14",
						"value": "1098.18",
						"displayRaw": "1,098.18"
					},
					{
						"date": "2026-08-18",
						"value": "1082.00",
						"displayRaw": "1,082.00"
					},
					{
						"date": "2026-08-19",
						"value": "1012.61",
						"displayRaw": "1,012.61"
					},
					{
						"date": "2026-08-20",
						"value": "1080.98",
						"displayRaw": "1,080.98"
					},
					{
						"date": "2026-08-21",
						"value": "1096.25",
						"displayRaw": "1,096.25"
					},
					{
						"date": "2026-08-24",
						"value": "1054.01",
						"displayRaw": "1,054.01"
					},
					{
						"date": "2026-08-25",
						"value": "1060.68",
						"displayRaw": "1,060.68"
					},
					{
						"date": "2026-08-26",
						"value": "1071.16",
						"displayRaw": "1,071.16"
					},
					{
						"date": "2026-08-27",
						"value": "1088.61",
						"displayRaw": "1,088.61"
					},
					{
						"date": "2026-08-28",
						"value": "1065.70",
						"displayRaw": "1,065.70"
					},
					{
						"date": "2026-08-31",
						"value": "1071.85",
						"displayRaw": "1,071.85"
					},
					{
						"date": "2026-09-01",
						"value": "1075.30",
						"displayRaw": "1,075.30"
					},
					{
						"date": "2026-09-02",
						"value": "1031.53",
						"displayRaw": "1,031.53"
					},
					{
						"date": "2026-09-03",
						"value": "1032.82",
						"displayRaw": "1,032.82"
					},
					{
						"date": "2026-09-04",
						"value": "1051.52",
						"displayRaw": "1,051.52"
					},
					{
						"date": "2026-09-07",
						"value": "1105.19",
						"displayRaw": "1,105.19"
					},
					{
						"date": "2026-09-08",
						"value": "1100.08",
						"displayRaw": "1,100.08"
					},
					{
						"date": "2026-09-09",
						"value": "1114.61",
						"displayRaw": "1,114.61"
					},
					{
						"date": "2026-09-10",
						"value": "1112.13",
						"displayRaw": "1,112.13"
					},
					{
						"date": "2026-09-11",
						"value": "1090.22",
						"displayRaw": "1,090.22"
					},
					{
						"date": "2026-09-14",
						"value": "1050.83",
						"displayRaw": "1,050.83"
					},
					{
						"date": "2026-09-15",
						"value": "1042.46",
						"displayRaw": "1,042.46"
					},
					{
						"date": "2026-09-16",
						"value": "1060.05",
						"displayRaw": "1,060.05"
					},
					{
						"date": "2026-09-17",
						"value": "1058.27",
						"displayRaw": "1,058.27"
					},
					{
						"date": "2026-09-18",
						"value": "1090.23",
						"displayRaw": "1,090.23"
					},
					{
						"date": "2026-09-21",
						"value": "1112.16",
						"displayRaw": "1,112.16"
					},
					{
						"date": "2026-09-22",
						"value": "1113.30",
						"displayRaw": "1,113.30"
					},
					{
						"date": "2026-09-23",
						"value": "1126.12",
						"displayRaw": "1,126.12"
					},
					{
						"date": "2026-09-28",
						"value": "1089.28",
						"displayRaw": "1,089.28"
					},
					{
						"date": "2026-09-29",
						"value": "1088.15",
						"displayRaw": "1,088.15"
					},
					{
						"date": "2026-09-30",
						"value": "1081.82",
						"displayRaw": "1,081.82"
					},
					{
						"date": "2026-10-01",
						"value": "1104.48",
						"displayRaw": "1,104.48"
					},
					{
						"date": "2026-10-02",
						"value": "1109.05",
						"displayRaw": "1,109.05"
					},
					{
						"date": "2026-10-06",
						"value": "1095.83",
						"displayRaw": "1,095.83"
					},
					{
						"date": "2026-10-07",
						"value": "1073.63",
						"displayRaw": "1,073.63"
					},
					{
						"date": "2026-10-08",
						"value": "1044.52",
						"displayRaw": "1,044.52"
					},
					{
						"date": "2026-10-12",
						"value": "1004.92",
						"displayRaw": "1,004.92"
					},
					{
						"date": "2026-10-13",
						"value": "942.07",
						"displayRaw": "942.07"
					},
					{
						"date": "2026-10-14",
						"value": "936.82",
						"displayRaw": "936.82"
					},
					{
						"date": "2026-10-15",
						"value": "860.70",
						"displayRaw": "860.70"
					},
					{
						"date": "2026-10-16",
						"value": "878.16",
						"displayRaw": "878.16"
					},
					{
						"date": "2026-10-19",
						"value": "891.30",
						"displayRaw": "891.30"
					},
					{
						"date": "2026-10-20",
						"value": "858.78",
						"displayRaw": "858.78"
					},
					{
						"date": "2026-10-21",
						"value": "891.04",
						"displayRaw": "891.04"
					},
					{
						"date": "2026-10-22",
						"value": "858.02",
						"displayRaw": "858.02"
					},
					{
						"date": "2026-10-23",
						"value": "862.77",
						"displayRaw": "862.77"
					},
					{
						"date": "2026-10-26",
						"value": "851.51",
						"displayRaw": "851.51"
					},
					{
						"date": "2026-10-27",
						"value": "881.07",
						"displayRaw": "881.07"
					},
					{
						"date": "2026-10-28",
						"value": "946.40",
						"displayRaw": "946.40"
					},
					{
						"date": "2026-10-29",
						"value": "935.87",
						"displayRaw": "935.87"
					},
					{
						"date": "2026-10-30",
						"value": "899.78",
						"displayRaw": "899.78"
					},
					{
						"date": "2026-11-02",
						"value": "920.63",
						"displayRaw": "920.63"
					},
					{
						"date": "2026-11-03",
						"value": "885.67",
						"displayRaw": "885.67"
					},
					{
						"date": "2026-11-04",
						"value": "889.25",
						"displayRaw": "889.25"
					},
					{
						"date": "2026-11-05",
						"value": "837.78",
						"displayRaw": "837.78"
					},
					{
						"date": "2026-11-06",
						"value": "783.23",
						"displayRaw": "783.23"
					},
					{
						"date": "2026-11-09",
						"value": "778.35",
						"displayRaw": "778.35"
					},
					{
						"date": "2026-11-10",
						"value": "814.31",
						"displayRaw": "814.31"
					},
					{
						"date": "2026-11-11",
						"value": "838.32",
						"displayRaw": "838.32"
					},
					{
						"date": "2026-11-12",
						"value": "833.57",
						"displayRaw": "833.57"
					},
					{
						"date": "2026-11-13",
						"value": "824.78",
						"displayRaw": "824.78"
					},
					{
						"date": "2026-11-16",
						"value": "791.56",
						"displayRaw": "791.56"
					},
					{
						"date": "2026-11-17",
						"value": "770.74",
						"displayRaw": "770.74"
					},
					{
						"date": "2026-11-18",
						"value": "787.71",
						"displayRaw": "787.71"
					},
					{
						"date": "2026-11-19",
						"value": "799.57",
						"displayRaw": "799.57"
					},
					{
						"date": "2026-11-20",
						"value": "755.34",
						"displayRaw": "755.34"
					}
				],
				"sources": [
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KPI200/price?page=1&pageSize=20",
						"sha256": "ace294307bb520633b15b1ae6e6145743634cb7f734be9c91b4d9c4c42a60dd0",
						"receivedAt": "2026-11-22T06:04:14.575403+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KPI200/price?page=2&pageSize=20",
						"sha256": "ad3b5a2af33e0930fac63c0252d0ec9243baecf842bc70a40366ce05077439e4",
						"receivedAt": "2026-11-22T06:04:14.639609+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KPI200/price?page=3&pageSize=20",
						"sha256": "ab47ae76c4a8a7fdf7e1dda72a31cce06899811005901b509440d847ff9ccaf9",
						"receivedAt": "2026-11-22T06:04:14.690002+00:00"
					},
					{
						"url": "https://stock.naver.com/api/securityFe/api/index/KPI200/price?page=4&pageSize=20",
						"sha256": "e94a1134f25eadb31f400ff5496eaa11b1b8ff4feb367a2e89a1ecfd343270f5",
						"receivedAt": "2026-11-22T06:04:14.735612+00:00"
					}
				],
				"intraday": false,
				"unit": "index points",
				"notOfficialExchangeTimestamp": true
			}
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/krHistoryRead.ts
/** Only the verified bundled packet supplies history; injection is a current-identity gate, never a supplier. */
function readKrIndexHistory(id, snapshot = kr_observations_default) {
	if (!Object.hasOwn(symbols, id)) return null;
	const quote = readKrIndexSnapshot(snapshot, id);
	if (!quote) return null;
	const matches = series.filter((item) => item.id === id);
	if (matches.length !== 1) return null;
	const item = matches[0];
	if (item.symbol !== symbols[id] || !item.sourceDateOnly || item.sourceAt !== null || item.intraday || !item.notOfficialExchangeTimestamp || !Number.isFinite(Date.parse(item.receivedAt)) || item.points.length !== 80 || item.sources.length !== 4) return null;
	for (const [index, source] of item.sources.entries()) if (source.url !== `https://stock.naver.com/api/securityFe/api/index/${item.symbol}/price?page=${index + 1}&pageSize=20` || !/^[a-f0-9]{64}$/.test(source.sha256) || !Number.isFinite(Date.parse(source.receivedAt)) || Date.parse(source.receivedAt) > Date.parse(item.receivedAt)) return null;
	let previous = "";
	for (const point of item.points) {
		if (!isObservationDate(point.date) || point.date <= previous || point.date > item.receivedAt.slice(0, 10) || !/^[1-9]\d*(?:\.\d{1,8})?$/.test(point.value) || point.value.length > 32 || point.displayRaw.replace(/,/g, "") !== point.value) return null;
		previous = point.date;
	}
	const last = item.points.at(-1);
	if (last.date !== quote.date || last.value !== quote.value) return null;
	return {
		id: item.id,
		series: item.symbol,
		provider: "Npay",
		sourceDateOnly: true,
		url: item.sources[0].url,
		receivedAt: item.receivedAt,
		sources: item.sources,
		observations: item.points.map((point) => ({
			date: point.date,
			close: point.value,
			displayRaw: point.displayRaw
		}))
	};
}
var symbols;
function init_krHistoryRead() {
	return (init_krHistoryRead = __esmMin((() => {
		init_kr_history_data();
		init_kr_observations();
		init_krRead();
		symbols = Object.freeze({
			kospi: "KOSPI",
			kosdaq: "KOSDAQ",
			kospi200: "KPI200"
		});
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-reference/personal-index-snapshots/historyRead.ts
/** Only the bounded bundled observations are a history supplier. Current injection cannot supply history. */
function readIndexHistory(id, snapshot = id === "sox" ? sox_observation_default : [
	"kospi",
	"kosdaq",
	"kospi200"
].includes(id) ? kr_observations_default : observations_default) {
	if (id === "sox") return readSoxIndexHistory(snapshot);
	if ([
		"kospi",
		"kosdaq",
		"kospi200"
	].includes(id)) return readKrIndexHistory(id, snapshot);
	const quote = readPersonalIndexSnapshot(snapshot, id);
	if (!quote) return null;
	const matches = items.filter((item) => item.id === id);
	if (matches.length !== 1) return null;
	const item = matches[0];
	if (item.series !== quote.series || item.url !== quote.url || !Number.isFinite(Date.parse(item.receivedAt)) || !/^[a-f0-9]{64}$/.test(item.rawSha256) || item.observations.length > 367) return null;
	let previous = "";
	for (const row of item.observations) {
		if (!isObservationDate(row.date) || row.date <= previous || row.date > item.receivedAt.slice(0, 10) || row.close !== null && (!/^[1-9]\d*(?:\.\d{1,8})?$/.test(row.close) || row.close.length > 32)) return null;
		previous = row.date;
	}
	const valid = item.observations.filter((row) => row.close !== null), last = valid.at(-1), prior = valid.at(-2);
	if (!last || !prior || last.date !== quote.latest.date || last.close !== quote.latest.close || prior.date !== quote.previous.date || prior.close !== quote.previous.close) return null;
	return item;
}
/** Same clamped UTC calendar-month boundary as referenceRatePeriod (its helper is private).
* Seven days includes the end date; 1/3/12 months include the calendar anniversary.
*/
function indexHistoryStart(end, period) {
	if (!isObservationDate(end) || !INDEX_HISTORY_PERIODS.some(([p]) => p === period)) throw TypeError("지수 기간 확인 필요");
	const date = /* @__PURE__ */ new Date(end + "T00:00:00Z");
	if (period === "7d") return (/* @__PURE__ */ new Date(+date - 6 * DAY)).toISOString().slice(0, 10);
	const months = period === "1m" ? 1 : period === "3m" ? 3 : 12, month = date.getUTCMonth() - months;
	const last = new Date(Date.UTC(date.getUTCFullYear(), month + 1, 0)).getUTCDate();
	return new Date(Date.UTC(date.getUTCFullYear(), month, Math.min(date.getUTCDate(), last))).toISOString().slice(0, 10);
}
function projectIndexHistory(history, period, width = 640, height = 280) {
	const end = history.observations.at(-1).date, start = indexHistoryStart(end, period);
	const rows = history.observations.filter((row) => row.date >= start && row.date <= end);
	const valid = rows.filter((row) => row.close !== null);
	if (valid.length < 2 || history.observations[0].date > start) return null;
	const first = valid[0], last = valid.at(-1);
	const minimum = valid.reduce((a, b) => compareDecimalStrings(a.close, b.close) < 0 ? a : b).close;
	const maximum = valid.reduce((a, b) => compareDecimalStrings(a.close, b.close) > 0 ? a : b).close;
	const min = scale(minimum), max = scale(maximum), pad = width <= 96 ? 2 : 24;
	const points = valid.map((row) => ({
		date: row.date,
		value: row.close,
		x: pad + (Date.parse(row.date) - Date.parse(start)) / Math.max(DAY, Date.parse(end) - Date.parse(start)) * (width - 2 * pad),
		y: max === min ? height / 2 : height - pad - Number((scale(row.close) - min) * BigInt((height - 2 * pad) * 1e3) / (max - min)) / 1e3
	}));
	const observedDates = new Set(rows.map((row) => row.date));
	const dates = [];
	for (let day = Date.parse(start); day <= Date.parse(end); day += DAY) {
		const date = new Date(day), key = date.toISOString().slice(0, 10), weekday = date.getUTCDay();
		if (weekday !== 0 && weekday !== 6 || observedDates.has(key)) dates.push(key);
	}
	const groups = referenceLineSegments(valid.map((row) => ({
		date: row.date,
		value: Number(row.close)
	})), dates);
	const coordinates = new Map(points.map((point) => [point.date, point]));
	const segments = groups.filter((group) => group.length > 1).map((group) => group.map((row) => {
		const p = coordinates.get(row.time);
		return `${p.x},${p.y}`;
	}).join(" "));
	const comparison = indexSnapshotComparison({
		latest: last,
		previous: first,
		receivedAt: history.receivedAt,
		url: history.url,
		series: history.series
	});
	return {
		start,
		end,
		rows,
		dates,
		points,
		segments,
		minimum,
		maximum,
		baseline: first,
		baselineY: points[0].y,
		...comparison
	};
}
var INDEX_HISTORY_PERIODS, DAY, scale;
function init_historyRead() {
	return (init_historyRead = __esmMin((() => {
		init_history_data();
		init_observations();
		init_kr_observations();
		init_sox_observation();
		init_soxHistoryRead();
		init_krHistoryRead();
		init_read();
		init_referenceLineEngine();
		init_portfolio();
		INDEX_HISTORY_PERIODS = [
			["7d", "1주"],
			["1m", "1개월"],
			["3m", "3개월"],
			["1y", "1년"]
		];
		DAY = 864e5;
		scale = (value) => {
			const [whole, tail = ""] = value.split(".");
			return BigInt(whole) * 10n ** 8n + BigInt(tail.padEnd(8, "0"));
		};
	})))();
}
//#endregion
export { init_observations as _, readIndexHistory as a, init_krRead as c, init_read as d, readPersonalIndexSnapshot as f, kr_observations_default as g, init_kr_observations as h, projectIndexHistory as i, readKrIndexSnapshot as l, sox_observation_default as m, indexHistoryStart as n, init_soxRead as o, init_sox_observation as p, init_historyRead as r, readSoxSnapshot as s, INDEX_HISTORY_PERIODS as t, indexSnapshotComparison as u, observations_default as v };
