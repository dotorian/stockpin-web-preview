import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
import { a as init_portfolio, i as decimalRatioPercent, t as addDecimalStrings } from "./portfolio-vaq7veGF.js";
import { n as isObservationDate, r as isUTCReceivedAt } from "./publicObservationTime-C8VMPwCp.js";
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/curve-release.json
var curve_release_default;
function init_curve_release() {
	return (init_curve_release = __esmMin((() => {
		curve_release_default = {
			schema: "stockpin.treasury.nominal-curve.v1",
			unit: "percent-per-annum",
			license: "http://creativecommons.org/publicdomain/zero/1.0/",
			rightsSource: "https://catalog.data.gov/dataset/interest-rate-statistics-daily-treasury-yield-curve-rates",
			range: {
				"from": "2026-08-23",
				"through": "2026-11-20"
			},
			months: [
				{
					"title": "DailyTreasuryYieldCurveRateData",
					"sourceUpdatedAt": "2026-11-15T01:02:18Z",
					"rowCount": 21,
					"raw": {
						"name": "202608",
						"url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202608",
						"finalUrl": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202608",
						"status": 200,
						"bytes": 33118,
						"sha256": "d7c1031ab47e78d0771dd6f4e2a2feb39c540335920633317b2ae653b0d2e805",
						"startedAt": "2026-11-15T14:15:31.118Z",
						"observedAt": "2026-11-15T14:15:32.104Z",
						"httpDate": "Sun, 15 Nov 2026 14:15:32 GMT",
						"contentType": "text/xml; charset=UTF-8",
						"file": "202608.raw"
					},
					"rows": [
						{
							"date": "2026-08-03",
							"values": {
								"BC_1YEAR": "4.07",
								"BC_3YEAR": "4.32",
								"BC_5YEAR": "4.40",
								"BC_10YEAR": "4.70",
								"BC_30YEAR": "5.23"
							}
						},
						{
							"date": "2026-08-04",
							"values": {
								"BC_1YEAR": "4.04",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.33",
								"BC_10YEAR": "4.63",
								"BC_30YEAR": "5.18"
							}
						},
						{
							"date": "2026-08-05",
							"values": {
								"BC_1YEAR": "4.03",
								"BC_3YEAR": "4.24",
								"BC_5YEAR": "4.33",
								"BC_10YEAR": "4.63",
								"BC_30YEAR": "5.17"
							}
						},
						{
							"date": "2026-08-06",
							"values": {
								"BC_1YEAR": "4.06",
								"BC_3YEAR": "4.31",
								"BC_5YEAR": "4.40",
								"BC_10YEAR": "4.69",
								"BC_30YEAR": "5.22"
							}
						},
						{
							"date": "2026-08-07",
							"values": {
								"BC_1YEAR": "4.01",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.35",
								"BC_10YEAR": "4.65",
								"BC_30YEAR": "5.19"
							}
						},
						{
							"date": "2026-08-10",
							"values": {
								"BC_1YEAR": "4.04",
								"BC_3YEAR": "4.31",
								"BC_5YEAR": "4.41",
								"BC_10YEAR": "4.72",
								"BC_30YEAR": "5.25"
							}
						},
						{
							"date": "2026-08-11",
							"values": {
								"BC_1YEAR": "4.03",
								"BC_3YEAR": "4.27",
								"BC_5YEAR": "4.39",
								"BC_10YEAR": "4.70",
								"BC_30YEAR": "5.24"
							}
						},
						{
							"date": "2026-08-12",
							"values": {
								"BC_1YEAR": "4.00",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.38",
								"BC_10YEAR": "4.68",
								"BC_30YEAR": "5.24"
							}
						},
						{
							"date": "2026-08-13",
							"values": {
								"BC_1YEAR": "3.97",
								"BC_3YEAR": "4.20",
								"BC_5YEAR": "4.32",
								"BC_10YEAR": "4.63",
								"BC_30YEAR": "5.21"
							}
						},
						{
							"date": "2026-08-14",
							"values": {
								"BC_1YEAR": "3.98",
								"BC_3YEAR": "4.24",
								"BC_5YEAR": "4.36",
								"BC_10YEAR": "4.68",
								"BC_30YEAR": "5.25"
							}
						},
						{
							"date": "2026-08-17",
							"values": {
								"BC_1YEAR": "4.00",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.38",
								"BC_10YEAR": "4.72",
								"BC_30YEAR": "5.31"
							}
						},
						{
							"date": "2026-08-18",
							"values": {
								"BC_1YEAR": "3.99",
								"BC_3YEAR": "4.26",
								"BC_5YEAR": "4.37",
								"BC_10YEAR": "4.71",
								"BC_30YEAR": "5.28"
							}
						},
						{
							"date": "2026-08-19",
							"values": {
								"BC_1YEAR": "4.00",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.35",
								"BC_10YEAR": "4.65",
								"BC_30YEAR": "5.19"
							}
						},
						{
							"date": "2026-08-20",
							"values": {
								"BC_1YEAR": "3.99",
								"BC_3YEAR": "4.26",
								"BC_5YEAR": "4.39",
								"BC_10YEAR": "4.69",
								"BC_30YEAR": "5.23"
							}
						},
						{
							"date": "2026-08-21",
							"values": {
								"BC_1YEAR": "4.03",
								"BC_3YEAR": "4.31",
								"BC_5YEAR": "4.43",
								"BC_10YEAR": "4.74",
								"BC_30YEAR": "5.27"
							}
						},
						{
							"date": "2026-08-24",
							"values": {
								"BC_1YEAR": "4.04",
								"BC_3YEAR": "4.31",
								"BC_5YEAR": "4.41",
								"BC_10YEAR": "4.70",
								"BC_30YEAR": "5.23"
							}
						},
						{
							"date": "2026-08-25",
							"values": {
								"BC_1YEAR": "4.01",
								"BC_3YEAR": "4.25",
								"BC_5YEAR": "4.35",
								"BC_10YEAR": "4.64",
								"BC_30YEAR": "5.17"
							}
						},
						{
							"date": "2026-08-26",
							"values": {
								"BC_1YEAR": "4.02",
								"BC_3YEAR": "4.29",
								"BC_5YEAR": "4.37",
								"BC_10YEAR": "4.66",
								"BC_30YEAR": "5.18"
							}
						},
						{
							"date": "2026-08-27",
							"values": {
								"BC_1YEAR": "4.04",
								"BC_3YEAR": "4.30",
								"BC_5YEAR": "4.38",
								"BC_10YEAR": "4.67",
								"BC_30YEAR": "5.19"
							}
						},
						{
							"date": "2026-08-28",
							"values": {
								"BC_1YEAR": "4.15",
								"BC_3YEAR": "4.41",
								"BC_5YEAR": "4.48",
								"BC_10YEAR": "4.73",
								"BC_30YEAR": "5.22"
							}
						},
						{
							"date": "2026-08-31",
							"values": {
								"BC_1YEAR": "4.16",
								"BC_3YEAR": "4.40",
								"BC_5YEAR": "4.49",
								"BC_10YEAR": "4.75",
								"BC_30YEAR": "5.25"
							}
						}
					]
				},
				{
					"title": "DailyTreasuryYieldCurveRateData",
					"sourceUpdatedAt": "2026-11-15T01:02:19Z",
					"rowCount": 21,
					"raw": {
						"name": "202609",
						"url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202609",
						"finalUrl": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202609",
						"status": 200,
						"bytes": 33118,
						"sha256": "62fb673bcb0deac35e6cafae29e6cf966f470566b6e15feb7e9a3197964ba90e",
						"startedAt": "2026-11-15T14:15:32.108Z",
						"observedAt": "2026-11-15T14:15:33.435Z",
						"httpDate": "Sun, 15 Nov 2026 14:15:33 GMT",
						"contentType": "text/xml; charset=UTF-8",
						"file": "202609.raw"
					},
					"rows": [
						{
							"date": "2026-09-01",
							"values": {
								"BC_1YEAR": "4.18",
								"BC_3YEAR": "4.46",
								"BC_5YEAR": "4.55",
								"BC_10YEAR": "4.79",
								"BC_30YEAR": "5.27"
							}
						},
						{
							"date": "2026-09-02",
							"values": {
								"BC_1YEAR": "4.16",
								"BC_3YEAR": "4.45",
								"BC_5YEAR": "4.54",
								"BC_10YEAR": "4.79",
								"BC_30YEAR": "5.27"
							}
						},
						{
							"date": "2026-09-03",
							"values": {
								"BC_1YEAR": "4.11",
								"BC_3YEAR": "4.41",
								"BC_5YEAR": "4.52",
								"BC_10YEAR": "4.77",
								"BC_30YEAR": "5.25"
							}
						},
						{
							"date": "2026-09-04",
							"values": {
								"BC_1YEAR": "4.13",
								"BC_3YEAR": "4.45",
								"BC_5YEAR": "4.54",
								"BC_10YEAR": "4.78",
								"BC_30YEAR": "5.24"
							}
						},
						{
							"date": "2026-09-08",
							"values": {
								"BC_1YEAR": "4.15",
								"BC_3YEAR": "4.44",
								"BC_5YEAR": "4.57",
								"BC_10YEAR": "4.80",
								"BC_30YEAR": "5.25"
							}
						},
						{
							"date": "2026-09-09",
							"values": {
								"BC_1YEAR": "4.17",
								"BC_3YEAR": "4.49",
								"BC_5YEAR": "4.61",
								"BC_10YEAR": "4.83",
								"BC_30YEAR": "5.28"
							}
						},
						{
							"date": "2026-09-10",
							"values": {
								"BC_1YEAR": "4.28",
								"BC_3YEAR": "4.63",
								"BC_5YEAR": "4.75",
								"BC_10YEAR": "4.95",
								"BC_30YEAR": "5.37"
							}
						},
						{
							"date": "2026-09-11",
							"values": {
								"BC_1YEAR": "4.35",
								"BC_3YEAR": "4.69",
								"BC_5YEAR": "4.78",
								"BC_10YEAR": "4.96",
								"BC_30YEAR": "5.35"
							}
						},
						{
							"date": "2026-09-14",
							"values": {
								"BC_1YEAR": "4.37",
								"BC_3YEAR": "4.73",
								"BC_5YEAR": "4.80",
								"BC_10YEAR": "4.97",
								"BC_30YEAR": "5.34"
							}
						},
						{
							"date": "2026-09-15",
							"values": {
								"BC_1YEAR": "4.39",
								"BC_3YEAR": "4.76",
								"BC_5YEAR": "4.83",
								"BC_10YEAR": "5.00",
								"BC_30YEAR": "5.36"
							}
						},
						{
							"date": "2026-09-16",
							"values": {
								"BC_1YEAR": "4.45",
								"BC_3YEAR": "4.82",
								"BC_5YEAR": "4.86",
								"BC_10YEAR": "5.01",
								"BC_30YEAR": "5.35"
							}
						},
						{
							"date": "2026-09-17",
							"values": {
								"BC_1YEAR": "4.40",
								"BC_3YEAR": "4.75",
								"BC_5YEAR": "4.78",
								"BC_10YEAR": "4.94",
								"BC_30YEAR": "5.29"
							}
						},
						{
							"date": "2026-09-18",
							"values": {
								"BC_1YEAR": "4.44",
								"BC_3YEAR": "4.83",
								"BC_5YEAR": "4.86",
								"BC_10YEAR": "5.01",
								"BC_30YEAR": "5.34"
							}
						},
						{
							"date": "2026-09-21",
							"values": {
								"BC_1YEAR": "4.45",
								"BC_3YEAR": "4.82",
								"BC_5YEAR": "4.83",
								"BC_10YEAR": "4.96",
								"BC_30YEAR": "5.29"
							}
						},
						{
							"date": "2026-09-22",
							"values": {
								"BC_1YEAR": "4.43",
								"BC_3YEAR": "4.81",
								"BC_5YEAR": "4.83",
								"BC_10YEAR": "4.96",
								"BC_30YEAR": "5.29"
							}
						},
						{
							"date": "2026-09-23",
							"values": {
								"BC_1YEAR": "4.49",
								"BC_3YEAR": "4.97",
								"BC_5YEAR": "4.99",
								"BC_10YEAR": "5.11",
								"BC_30YEAR": "5.40"
							}
						},
						{
							"date": "2026-09-24",
							"values": {
								"BC_1YEAR": "4.51",
								"BC_3YEAR": "4.99",
								"BC_5YEAR": "5.03",
								"BC_10YEAR": "5.18",
								"BC_30YEAR": "5.47"
							}
						},
						{
							"date": "2026-09-25",
							"values": {
								"BC_1YEAR": "4.50",
								"BC_3YEAR": "4.94",
								"BC_5YEAR": "4.98",
								"BC_10YEAR": "5.17",
								"BC_30YEAR": "5.49"
							}
						},
						{
							"date": "2026-09-28",
							"values": {
								"BC_1YEAR": "4.59",
								"BC_3YEAR": "5.01",
								"BC_5YEAR": "5.06",
								"BC_10YEAR": "5.24",
								"BC_30YEAR": "5.56"
							}
						},
						{
							"date": "2026-09-29",
							"values": {
								"BC_1YEAR": "4.58",
								"BC_3YEAR": "4.98",
								"BC_5YEAR": "5.06",
								"BC_10YEAR": "5.26",
								"BC_30YEAR": "5.59"
							}
						},
						{
							"date": "2026-09-30",
							"values": {
								"BC_1YEAR": "4.54",
								"BC_3YEAR": "5.00",
								"BC_5YEAR": "5.09",
								"BC_10YEAR": "5.29",
								"BC_30YEAR": "5.64"
							}
						}
					]
				},
				{
					"title": "DailyTreasuryYieldCurveRateData",
					"sourceUpdatedAt": "2026-11-15T01:02:08Z",
					"rowCount": 21,
					"raw": {
						"name": "202610",
						"url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202610",
						"finalUrl": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202610",
						"status": 200,
						"bytes": 33118,
						"sha256": "7093adad69ca8545e3a75d9458b5006d50e257de1b6c861b090d1171a16f3842",
						"startedAt": "2026-11-15T14:15:33.437Z",
						"observedAt": "2026-11-15T14:15:34.316Z",
						"httpDate": "Sun, 15 Nov 2026 14:15:34 GMT",
						"contentType": "text/xml; charset=UTF-8",
						"file": "202610.raw"
					},
					"rows": [
						{
							"date": "2026-10-01",
							"values": {
								"BC_1YEAR": "4.44",
								"BC_3YEAR": "4.91",
								"BC_5YEAR": "5.01",
								"BC_10YEAR": "5.24",
								"BC_30YEAR": "5.61"
							}
						},
						{
							"date": "2026-10-02",
							"values": {
								"BC_1YEAR": "4.46",
								"BC_3YEAR": "4.96",
								"BC_5YEAR": "5.06",
								"BC_10YEAR": "5.28",
								"BC_30YEAR": "5.63"
							}
						},
						{
							"date": "2026-10-05",
							"values": {
								"BC_1YEAR": "4.47",
								"BC_3YEAR": "4.97",
								"BC_5YEAR": "5.06",
								"BC_10YEAR": "5.31",
								"BC_30YEAR": "5.66"
							}
						},
						{
							"date": "2026-10-06",
							"values": {
								"BC_1YEAR": "4.46",
								"BC_3YEAR": "4.88",
								"BC_5YEAR": "5.03",
								"BC_10YEAR": "5.27",
								"BC_30YEAR": "5.64"
							}
						},
						{
							"date": "2026-10-07",
							"values": {
								"BC_1YEAR": "4.42",
								"BC_3YEAR": "4.87",
								"BC_5YEAR": "5.03",
								"BC_10YEAR": "5.28",
								"BC_30YEAR": "5.67"
							}
						},
						{
							"date": "2026-10-08",
							"values": {
								"BC_1YEAR": "4.44",
								"BC_3YEAR": "4.85",
								"BC_5YEAR": "4.99",
								"BC_10YEAR": "5.22",
								"BC_30YEAR": "5.60"
							}
						},
						{
							"date": "2026-10-09",
							"values": {
								"BC_1YEAR": "4.47",
								"BC_3YEAR": "4.89",
								"BC_5YEAR": "5.02",
								"BC_10YEAR": "5.24",
								"BC_30YEAR": "5.60"
							}
						},
						{
							"date": "2026-10-13",
							"values": {
								"BC_1YEAR": "4.48",
								"BC_3YEAR": "4.90",
								"BC_5YEAR": "5.00",
								"BC_10YEAR": "5.21",
								"BC_30YEAR": "5.56"
							}
						},
						{
							"date": "2026-10-14",
							"values": {
								"BC_1YEAR": "4.53",
								"BC_3YEAR": "4.92",
								"BC_5YEAR": "5.00",
								"BC_10YEAR": "5.19",
								"BC_30YEAR": "5.52"
							}
						},
						{
							"date": "2026-10-15",
							"values": {
								"BC_1YEAR": "4.49",
								"BC_3YEAR": "4.85",
								"BC_5YEAR": "4.91",
								"BC_10YEAR": "5.10",
								"BC_30YEAR": "5.43"
							}
						},
						{
							"date": "2026-10-16",
							"values": {
								"BC_1YEAR": "4.46",
								"BC_3YEAR": "4.82",
								"BC_5YEAR": "4.89",
								"BC_10YEAR": "5.09",
								"BC_30YEAR": "5.43"
							}
						},
						{
							"date": "2026-10-19",
							"values": {
								"BC_1YEAR": "4.50",
								"BC_3YEAR": "4.85",
								"BC_5YEAR": "4.94",
								"BC_10YEAR": "5.15",
								"BC_30YEAR": "5.48"
							}
						},
						{
							"date": "2026-10-20",
							"values": {
								"BC_1YEAR": "4.51",
								"BC_3YEAR": "4.86",
								"BC_5YEAR": "4.94",
								"BC_10YEAR": "5.12",
								"BC_30YEAR": "5.42"
							}
						},
						{
							"date": "2026-10-21",
							"values": {
								"BC_1YEAR": "4.52",
								"BC_3YEAR": "4.89",
								"BC_5YEAR": "4.95",
								"BC_10YEAR": "5.13",
								"BC_30YEAR": "5.42"
							}
						},
						{
							"date": "2026-10-22",
							"values": {
								"BC_1YEAR": "4.41",
								"BC_3YEAR": "4.72",
								"BC_5YEAR": "4.78",
								"BC_10YEAR": "4.96",
								"BC_30YEAR": "5.29"
							}
						},
						{
							"date": "2026-10-23",
							"values": {
								"BC_1YEAR": "4.44",
								"BC_3YEAR": "4.75",
								"BC_5YEAR": "4.82",
								"BC_10YEAR": "5.00",
								"BC_30YEAR": "5.33"
							}
						},
						{
							"date": "2026-10-26",
							"values": {
								"BC_1YEAR": "4.47",
								"BC_3YEAR": "4.79",
								"BC_5YEAR": "4.84",
								"BC_10YEAR": "5.00",
								"BC_30YEAR": "5.31"
							}
						},
						{
							"date": "2026-10-27",
							"values": {
								"BC_1YEAR": "4.50",
								"BC_3YEAR": "4.80",
								"BC_5YEAR": "4.82",
								"BC_10YEAR": "4.99",
								"BC_30YEAR": "5.30"
							}
						},
						{
							"date": "2026-10-28",
							"values": {
								"BC_1YEAR": "4.47",
								"BC_3YEAR": "4.80",
								"BC_5YEAR": "4.85",
								"BC_10YEAR": "5.05",
								"BC_30YEAR": "5.37"
							}
						},
						{
							"date": "2026-10-29",
							"values": {
								"BC_1YEAR": "4.42",
								"BC_3YEAR": "4.73",
								"BC_5YEAR": "4.78",
								"BC_10YEAR": "4.98",
								"BC_30YEAR": "5.32"
							}
						},
						{
							"date": "2026-10-30",
							"values": {
								"BC_1YEAR": "4.36",
								"BC_3YEAR": "4.65",
								"BC_5YEAR": "4.71",
								"BC_10YEAR": "4.94",
								"BC_30YEAR": "5.31"
							}
						}
					]
				},
				{
					"title": "DailyTreasuryYieldCurveRateData",
					"sourceUpdatedAt": "2026-11-20T15:59:16Z",
					"rows": [
						{
							"date": "2026-11-02",
							"values": {
								"BC_1YEAR": "4.38",
								"BC_3YEAR": "4.65",
								"BC_5YEAR": "4.70",
								"BC_10YEAR": "4.91",
								"BC_30YEAR": "5.28"
							}
						},
						{
							"date": "2026-11-03",
							"values": {
								"BC_1YEAR": "4.40",
								"BC_3YEAR": "4.68",
								"BC_5YEAR": "4.74",
								"BC_10YEAR": "4.95",
								"BC_30YEAR": "5.32"
							}
						},
						{
							"date": "2026-11-04",
							"values": {
								"BC_1YEAR": "4.39",
								"BC_3YEAR": "4.64",
								"BC_5YEAR": "4.69",
								"BC_10YEAR": "4.90",
								"BC_30YEAR": "5.28"
							}
						},
						{
							"date": "2026-11-05",
							"values": {
								"BC_1YEAR": "4.28",
								"BC_3YEAR": "4.53",
								"BC_5YEAR": "4.59",
								"BC_10YEAR": "4.84",
								"BC_30YEAR": "5.25"
							}
						},
						{
							"date": "2026-11-06",
							"values": {
								"BC_1YEAR": "4.33",
								"BC_3YEAR": "4.59",
								"BC_5YEAR": "4.64",
								"BC_10YEAR": "4.86",
								"BC_30YEAR": "5.26"
							}
						},
						{
							"date": "2026-11-09",
							"values": {
								"BC_1YEAR": "4.38",
								"BC_3YEAR": "4.58",
								"BC_5YEAR": "4.67",
								"BC_10YEAR": "4.88",
								"BC_30YEAR": "5.26"
							}
						},
						{
							"date": "2026-11-10",
							"values": {
								"BC_1YEAR": "4.56",
								"BC_3YEAR": "4.74",
								"BC_5YEAR": "4.81",
								"BC_10YEAR": "4.98",
								"BC_30YEAR": "5.35"
							}
						},
						{
							"date": "2026-11-12",
							"values": {
								"BC_1YEAR": "4.65",
								"BC_3YEAR": "4.90",
								"BC_5YEAR": "4.95",
								"BC_10YEAR": "5.10",
								"BC_30YEAR": "5.43"
							}
						},
						{
							"date": "2026-11-13",
							"values": {
								"BC_1YEAR": "4.65",
								"BC_3YEAR": "4.92",
								"BC_5YEAR": "4.98",
								"BC_10YEAR": "5.15",
								"BC_30YEAR": "5.47"
							}
						},
						{
							"date": "2026-11-16",
							"values": {
								"BC_1YEAR": "4.62",
								"BC_3YEAR": "4.87",
								"BC_5YEAR": "4.93",
								"BC_10YEAR": "5.12",
								"BC_30YEAR": "5.46"
							}
						},
						{
							"date": "2026-11-17",
							"values": {
								"BC_1YEAR": "4.60",
								"BC_3YEAR": "4.84",
								"BC_5YEAR": "4.90",
								"BC_10YEAR": "5.10",
								"BC_30YEAR": "5.46"
							}
						},
						{
							"date": "2026-11-18",
							"values": {
								"BC_1YEAR": "4.62",
								"BC_3YEAR": "4.84",
								"BC_5YEAR": "4.89",
								"BC_10YEAR": "5.07",
								"BC_30YEAR": "5.41"
							}
						},
						{
							"date": "2026-11-19",
							"values": {
								"BC_1YEAR": "4.62",
								"BC_3YEAR": "4.81",
								"BC_5YEAR": "4.86",
								"BC_10YEAR": "5.04",
								"BC_30YEAR": "5.40"
							}
						},
						{
							"date": "2026-11-20",
							"values": {
								"BC_1YEAR": "4.51",
								"BC_3YEAR": "4.65",
								"BC_5YEAR": "4.71",
								"BC_10YEAR": "4.92",
								"BC_30YEAR": "5.31"
							}
						}
					],
					"rowCount": 14,
					"raw": {
						"name": "202611",
						"url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202611",
						"finalUrl": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202611",
						"status": 200,
						"bytes": 22303,
						"sha256": "da69cbfc4ce1f669d7127d27668e2a264e820d58d539215b635e1eb09693e7fc",
						"startedAt": "2026-11-21T02:36:16.919Z",
						"observedAt": "2026-11-21T02:36:35.708Z",
						"httpDate": "Sat, 21 Nov 2026 02:36:35 GMT",
						"contentType": "text/xml; charset=UTF-8",
						"file": "202611-http1.raw"
					}
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/curve.ts
function valid(ok) {
	if (!ok) throw new Error("Invalid Treasury curve snapshot");
}
function copyWire(input) {
	let nodes = 0;
	const seen = /* @__PURE__ */ new Set();
	function copy(v, depth) {
		valid(++nodes <= 4096 && depth <= 8);
		if (v === null || typeof v === "boolean") return v;
		if (typeof v === "string") {
			valid(v.length <= 2048);
			return v;
		}
		if (typeof v === "number") {
			valid(Number.isFinite(v));
			return v;
		}
		valid(typeof v === "object" && v !== null && !seen.has(v));
		const array = Array.isArray(v);
		valid(Object.getPrototypeOf(v) === (array ? Array.prototype : Object.prototype));
		const keys = Reflect.ownKeys(v);
		valid(keys.length <= 128);
		seen.add(v);
		const out = array ? [] : {};
		if (array) {
			const length = Object.getOwnPropertyDescriptor(v, "length");
			valid(length && "value" in length && Number.isSafeInteger(length.value) && length.value <= 124);
			valid(keys.length === length.value + 1);
			for (let i = 0; i < length.value; i++) valid(Object.hasOwn(v, String(i)));
		}
		for (const key of keys) {
			valid(typeof key === "string");
			if (array && key === "length") continue;
			valid(key !== "__proto__" && key !== "constructor" && key !== "prototype");
			const descriptor = Object.getOwnPropertyDescriptor(v, key);
			valid(descriptor && "value" in descriptor && descriptor.enumerable);
			Object.defineProperty(out, key, {
				value: copy(descriptor.value, depth + 1),
				enumerable: true,
				writable: true,
				configurable: true
			});
		}
		seen.delete(v);
		return out;
	}
	return copy(input, 0);
}
function keys(v, expected) {
	valid(v && typeof v === "object" && !Array.isArray(v));
	valid(Object.keys(v).length === expected.length && expected.every((k) => Object.hasOwn(v, k)));
}
function day$1(v) {
	valid(typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v));
	valid(Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v);
}
function stamp$1(v) {
	valid(typeof v === "string" && /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|\+00:00)$/.test(v));
	day$1(v.slice(0, 10));
	valid(Number.isFinite(Date.parse(v)));
	return Date.parse(v);
}
/** Validates metadata, not the claimed bytes/hash against an absent XML body. */
function decodeTreasuryCurve(input, now) {
	const r = copyWire(input);
	const nowMs = stamp$1(now);
	keys(r, [
		"schema",
		"unit",
		"license",
		"rightsSource",
		"range",
		"months"
	]);
	valid(r.schema === "stockpin.treasury.nominal-curve.v1" && r.unit === "percent-per-annum");
	valid(r.license === "http://creativecommons.org/publicdomain/zero/1.0/" && r.rightsSource === "https://catalog.data.gov/dataset/interest-rate-statistics-daily-treasury-yield-curve-rates");
	keys(r.range, ["from", "through"]);
	day$1(r.range.from);
	day$1(r.range.through);
	valid(r.range.from <= r.range.through && Date.parse(r.range.through) <= nowMs && Date.parse(r.range.through) - Date.parse(r.range.from) < 7776e6);
	valid(Array.isArray(r.months) && r.months.length > 0 && r.months.length <= 4);
	const expected = /* @__PURE__ */ new Set();
	for (let d = Date.parse(r.range.from); d <= Date.parse(r.range.through); d += 864e5) expected.add(new Date(d).toISOString().slice(0, 7).replace("-", ""));
	valid(expected.size === r.months.length);
	let previous = "";
	let previousMonth = "";
	let inRange = false;
	for (const m of r.months) {
		keys(m, [
			"title",
			"sourceUpdatedAt",
			"rowCount",
			"raw",
			"rows"
		]);
		valid(m.title === "DailyTreasuryYieldCurveRateData");
		const raw = m.raw;
		keys(raw, [
			"name",
			"url",
			"finalUrl",
			"status",
			"bytes",
			"sha256",
			"observedAt",
			"startedAt",
			"httpDate",
			"contentType",
			"file"
		]);
		valid(typeof raw.name === "string" && /^\d{6}$/.test(raw.name) && raw.name > previousMonth && expected.delete(raw.name));
		previousMonth = raw.name;
		const url = `https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=${raw.name}`;
		valid(raw.url === url && raw.finalUrl === url && raw.status === 200 && raw.contentType === "text/xml; charset=UTF-8");
		valid(typeof raw.sha256 === "string" && /^[a-f0-9]{64}$/.test(raw.sha256) && Number.isSafeInteger(raw.bytes) && raw.bytes > 0);
		valid(typeof raw.file === "string" && raw.file.length > 0);
		const observed = stamp$1(raw.observedAt);
		valid(stamp$1(raw.startedAt) <= observed && observed <= nowMs && stamp$1(m.sourceUpdatedAt) <= observed);
		valid(typeof raw.httpDate === "string" && Number.isFinite(Date.parse(raw.httpDate)) && new Date(raw.httpDate).toUTCString() === raw.httpDate && Date.parse(raw.httpDate) - observed < 1e3);
		valid(Array.isArray(m.rows) && Number.isInteger(m.rowCount) && m.rowCount > 0 && m.rowCount <= 31 && m.rows.length === m.rowCount);
		for (const row of m.rows) {
			keys(row, ["date", "values"]);
			day$1(row.date);
			valid(row.date > previous && row.date.slice(0, 7).replace("-", "") === raw.name && Date.parse(row.date) <= observed);
			keys(row.values, TREASURY_CURVE_IDS);
			for (const id of TREASURY_CURVE_IDS) {
				const v = row.values[id];
				valid(v === null || typeof v === "string" && v.length <= 128 && /^-?\d+\.\d+$/.test(v));
			}
			previous = row.date;
			if (row.date >= r.range.from && row.date <= r.range.through) inRange = true;
		}
	}
	valid(expected.size === 0 && inRange);
	return r;
}
function difference$2(current, previous) {
	const scale = Math.max(current.split(".")[1].length, previous.split(".")[1].length);
	const integer = (s) => {
		const [whole, fraction] = s.split(".");
		return BigInt(whole + fraction.padEnd(scale, "0"));
	};
	const delta = integer(current) - integer(previous);
	const direction = delta > 0n ? "up" : delta < 0n ? "down" : "flat";
	const digits = (delta < 0n ? -delta : delta).toString().padStart(scale + 1, "0");
	const fraction = digits.slice(-scale).replace(/0+$/, "");
	const text = digits.slice(0, -scale) + (fraction ? `.${fraction}` : "");
	return {
		direction,
		changeText: `${delta > 0n ? "+" : delta < 0n ? "-" : ""}${text}%p`
	};
}
/** Pure projection of an admitted snapshot. Numeric chart approximation belongs to the UI. */
function projectTreasuryCurve(decoded) {
	const all = decoded.months.flatMap((m) => m.rows);
	const points = all.filter((row) => row.date >= decoded.range.from && row.date <= decoded.range.through);
	const latest = points.at(-1);
	const predecessor = all[all.indexOf(latest) - 1];
	const latestStamp = (values) => values.reduce((a, b) => stamp$1(a) >= stamp$1(b) ? a : b);
	return {
		asOf: latest.date,
		observedAt: latestStamp(decoded.months.map((m) => m.raw.observedAt)),
		sourceUpdatedAt: latestStamp(decoded.months.map((m) => m.sourceUpdatedAt)),
		range: { ...decoded.range },
		sources: decoded.months.map((m) => ({ ...m.raw })),
		rows: TREASURY_CURVE_IDS.map((id) => {
			const rawValue = latest.values[id];
			const before = predecessor?.values[id];
			const comparable = rawValue !== null && before !== null && before !== void 0;
			const change = comparable ? difference$2(rawValue, before) : {
				changeText: "등락 미확인",
				direction: "unknown"
			};
			return {
				id,
				label: `미국 국채 ${id.slice(3, -4)}년`,
				valueText: rawValue === null ? "자료 없음" : `${rawValue}%`,
				rawValue,
				...change,
				comparisonDate: comparable ? predecessor.date : null,
				points: points.map((row) => ({
					date: row.date,
					value: row.values[id]
				})),
				...all.length ? { historyPoints: all.filter((row) => row.date <= latest.date).map((row) => ({
					date: row.date,
					value: row.values[id]
				})) } : {}
			};
		})
	};
}
var TREASURY_CURVE_IDS;
function init_curve() {
	return (init_curve = __esmMin((() => {
		TREASURY_CURVE_IDS = [
			"BC_1YEAR",
			"BC_3YEAR",
			"BC_5YEAR",
			"BC_10YEAR",
			"BC_30YEAR"
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/korea/bok-ktb-capture.json
var schema$5, unit$4, sourceUrl$2, pageUrl, receivedAt$4, publicationDate, sourceUpdatedAt$1, rawSha256$2, tenors$1, displayDecimals, observations$4;
function init_bok_ktb_capture() {
	return (init_bok_ktb_capture = __esmMin((() => {
		schema$5 = "stockpin.bok-ktb-capture.v1";
		unit$4 = "annual-percent";
		sourceUrl$2 = "https://www.bok.or.kr/fileSrc/portal/62d0f8b63e6349c0b59f4da763b6f2e5/1/745481e10c9b4f0488baa1c1fbdfa433.xlsx";
		pageUrl = "https://www.bok.or.kr/portal/bbs/P0002018/view.do?nttId=11066801&oldMenuNo=201150&menuNo=200366&programType=newsData&depth=200366&relate=Y";
		receivedAt$4 = "2026-11-22T23:58:41.498737+00:00";
		publicationDate = "2026-11-19";
		sourceUpdatedAt$1 = null;
		rawSha256$2 = "b35c7f1becdf90136bcae1cd6eb6c2fd1a9502dde71f174991415f4fd904f5c8";
		tenors$1 = ["3Y", "5Y"];
		displayDecimals = 3;
		observations$4 = [
			{
				"date": "2026-11-11",
				"sourceDate": "11. 11",
				"values": {
					"3Y": "3.729",
					"5Y": "3.810"
				},
				"sourceCells": {
					"3Y": {
						"ref": "F22",
						"rawNumeric": "3.7290000000000001",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.729"
					},
					"5Y": {
						"ref": "F23",
						"rawNumeric": "3.81",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.810"
					}
				}
			},
			{
				"date": "2026-11-12",
				"sourceDate": "11. 12",
				"values": {
					"3Y": "3.729",
					"5Y": "3.803"
				},
				"sourceCells": {
					"3Y": {
						"ref": "G22",
						"rawNumeric": "3.7290000000000001",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.729"
					},
					"5Y": {
						"ref": "G23",
						"rawNumeric": "3.8029999999999999",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.803"
					}
				}
			},
			{
				"date": "2026-11-13",
				"sourceDate": "11. 13",
				"values": {
					"3Y": "3.759",
					"5Y": "3.841"
				},
				"sourceCells": {
					"3Y": {
						"ref": "H22",
						"rawNumeric": "3.7589999999999999",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.759"
					},
					"5Y": {
						"ref": "H23",
						"rawNumeric": "3.8410000000000002",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.841"
					}
				}
			},
			{
				"date": "2026-11-16",
				"sourceDate": "11. 16",
				"values": {
					"3Y": "3.743",
					"5Y": "3.830"
				},
				"sourceCells": {
					"3Y": {
						"ref": "I22",
						"rawNumeric": "3.7429999999999999",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.743"
					},
					"5Y": {
						"ref": "I23",
						"rawNumeric": "3.83",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.830"
					}
				}
			},
			{
				"date": "2026-11-17",
				"sourceDate": "11. 17",
				"values": {
					"3Y": "3.725",
					"5Y": "3.825"
				},
				"sourceCells": {
					"3Y": {
						"ref": "J22",
						"rawNumeric": "3.7250000000000001",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.725"
					},
					"5Y": {
						"ref": "J23",
						"rawNumeric": "3.8250000000000002",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.825"
					}
				}
			},
			{
				"date": "2026-11-18",
				"sourceDate": "11. 18",
				"values": {
					"3Y": "3.736",
					"5Y": "3.839"
				},
				"sourceCells": {
					"3Y": {
						"ref": "K22",
						"rawNumeric": "3.7360000000000002",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.736"
					},
					"5Y": {
						"ref": "K23",
						"rawNumeric": "3.839",
						"numberFormat": "0.000_);[Red]\\(0.000\\)",
						"displayedValue": "3.839"
					}
				}
			}
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/korea/reader.ts
function difference$1(current, previous) {
	const d = BigInt(current.replace(".", "")) - BigInt(previous.replace(".", "")), digits = (d < 0n ? -d : d).toString().padStart(4, "0");
	return `${d > 0n ? "+" : d < 0n ? "-" : ""}${digits.slice(0, -3)}.${digits.slice(-3)}%p`;
}
/** Build-bundled official workbook only; never inspects a supplied caller object. */
function readKoreaTreasury(...external) {
	if (external.length) throw Error("Bundled BOK data only");
	if (schema$5 !== "stockpin.bok-ktb-capture.v1" || unit$4 !== "annual-percent" || tenors$1.join(",") !== "3Y,5Y" || displayDecimals !== 3 || !isUTCReceivedAt(receivedAt$4) || !isObservationDate(publicationDate) || !/^[a-f0-9]{64}$/.test(rawSha256$2) || !sourceUrl$2.startsWith("https://www.bok.or.kr/fileSrc/portal/")) throw Error("Invalid BOK capture");
	let previousDate = "";
	const observations = observations$4.map((o) => {
		if (!isObservationDate(o.date) || o.date <= previousDate || o.date > publicationDate || publicationDate > receivedAt$4.slice(0, 10) || Object.keys(o.values).sort().join(",") !== "3Y,5Y") throw Error("Invalid BOK dates");
		previousDate = o.date;
		for (const t of KOREA_TREASURY_TENORS) {
			const c = o.sourceCells[t];
			if (!/^-?(?:0|[1-9]\d*)\.\d{3}$/.test(o.values[t]) || !Number.isFinite(Number(o.values[t])) || c.displayedValue !== o.values[t] || !c.numberFormat.includes("0.000") || !/^-?\d+(?:\.\d+)?$/.test(c.rawNumeric)) throw Error("Invalid BOK yields");
		}
		return Object.freeze({
			...o,
			values: Object.freeze({ ...o.values }),
			sourceCells: Object.freeze({
				"3Y": Object.freeze({ ...o.sourceCells["3Y"] }),
				"5Y": Object.freeze({ ...o.sourceCells["5Y"] })
			})
		});
	});
	if (observations.length < 2) throw Error("Missing BOK observations");
	const latest = observations.at(-1), previous = observations.at(-2);
	return Object.freeze({
		sourceUrl: sourceUrl$2,
		pageUrl,
		receivedAt: receivedAt$4,
		publicationDate,
		sourceUpdatedAt: sourceUpdatedAt$1,
		asOf: latest.date,
		observations: Object.freeze(observations),
		rows: Object.freeze(KOREA_TREASURY_TENORS.map((t) => Object.freeze({
			id: `treasury-kr:${t}`,
			tenor: t,
			label: `한국 국채 ${t.slice(0, -1)}년`,
			value: latest.values[t],
			comparisonDate: previous.date,
			changeText: difference$1(latest.values[t], previous.values[t])
		})))
	});
}
var KOREA_TREASURY_TENORS, KOREA_TREASURY_INTEREST_IDS;
function init_reader() {
	return (init_reader = __esmMin((() => {
		init_bok_ktb_capture();
		KOREA_TREASURY_TENORS = Object.freeze(["3Y", "5Y"]);
		KOREA_TREASURY_INTEREST_IDS = Object.freeze(KOREA_TREASURY_TENORS.map((t) => `treasury-kr:${t}`));
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/japan/mof-jgb-capture.json
var schema$4, sourceUrl$1, methodologyUrl, unit$3, receivedAt$3, sourceUpdatedAt, tenors, observations$3;
function init_mof_jgb_capture() {
	return (init_mof_jgb_capture = __esmMin((() => {
		schema$4 = "stockpin.mof-jgb-capture.v1";
		sourceUrl$1 = "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/jgbcme.csv";
		methodologyUrl = "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/qa.htm";
		unit$3 = "percent";
		receivedAt$3 = "2026-11-22T07:14:26.490Z";
		sourceUpdatedAt = null;
		tenors = [
			"1Y",
			"2Y",
			"3Y",
			"4Y",
			"5Y",
			"6Y",
			"7Y",
			"8Y",
			"9Y",
			"10Y",
			"15Y",
			"20Y",
			"25Y",
			"30Y",
			"40Y"
		];
		observations$3 = [
			{
				"date": "2026-11-02",
				"values": {
					"1Y": "1.671",
					"2Y": "1.88",
					"3Y": "1.982",
					"4Y": "2.136",
					"5Y": "2.243",
					"6Y": "2.326",
					"7Y": "2.429",
					"8Y": "2.569",
					"9Y": "2.692",
					"10Y": "2.817",
					"15Y": "3.362",
					"20Y": "3.669",
					"25Y": "3.972",
					"30Y": "3.94",
					"40Y": "3.96"
				}
			},
			{
				"date": "2026-11-04",
				"values": {
					"1Y": "1.676",
					"2Y": "1.891",
					"3Y": "1.997",
					"4Y": "2.159",
					"5Y": "2.269",
					"6Y": "2.358",
					"7Y": "2.465",
					"8Y": "2.603",
					"9Y": "2.728",
					"10Y": "2.855",
					"15Y": "3.393",
					"20Y": "3.693",
					"25Y": "4.004",
					"30Y": "3.979",
					"40Y": "3.99"
				}
			},
			{
				"date": "2026-11-05",
				"values": {
					"1Y": "1.658",
					"2Y": "1.86",
					"3Y": "1.953",
					"4Y": "2.108",
					"5Y": "2.21",
					"6Y": "2.299",
					"7Y": "2.396",
					"8Y": "2.536",
					"9Y": "2.669",
					"10Y": "2.806",
					"15Y": "3.336",
					"20Y": "3.64",
					"25Y": "3.949",
					"30Y": "3.915",
					"40Y": "3.929"
				}
			},
			{
				"date": "2026-11-06",
				"values": {
					"1Y": "1.558",
					"2Y": "1.732",
					"3Y": "1.823",
					"4Y": "1.973",
					"5Y": "2.07",
					"6Y": "2.16",
					"7Y": "2.261",
					"8Y": "2.411",
					"9Y": "2.552",
					"10Y": "2.696",
					"15Y": "3.274",
					"20Y": "3.599",
					"25Y": "3.926",
					"30Y": "3.898",
					"40Y": "3.925"
				}
			},
			{
				"date": "2026-11-09",
				"values": {
					"1Y": "1.595",
					"2Y": "1.778",
					"3Y": "1.871",
					"4Y": "2.011",
					"5Y": "2.115",
					"6Y": "2.198",
					"7Y": "2.302",
					"8Y": "2.446",
					"9Y": "2.584",
					"10Y": "2.724",
					"15Y": "3.289",
					"20Y": "3.604",
					"25Y": "3.939",
					"30Y": "3.911",
					"40Y": "3.941"
				}
			},
			{
				"date": "2026-11-10",
				"values": {
					"1Y": "1.597",
					"2Y": "1.784",
					"3Y": "1.876",
					"4Y": "2.019",
					"5Y": "2.124",
					"6Y": "2.211",
					"7Y": "2.325",
					"8Y": "2.464",
					"9Y": "2.603",
					"10Y": "2.748",
					"15Y": "3.312",
					"20Y": "3.629",
					"25Y": "3.958",
					"30Y": "3.935",
					"40Y": "3.996"
				}
			},
			{
				"date": "2026-11-11",
				"values": {
					"1Y": "1.654",
					"2Y": "1.861",
					"3Y": "1.957",
					"4Y": "2.106",
					"5Y": "2.214",
					"6Y": "2.306",
					"7Y": "2.419",
					"8Y": "2.558",
					"9Y": "2.692",
					"10Y": "2.84",
					"15Y": "3.382",
					"20Y": "3.696",
					"25Y": "4.011",
					"30Y": "3.99",
					"40Y": "4.029"
				}
			},
			{
				"date": "2026-11-12",
				"values": {
					"1Y": "1.653",
					"2Y": "1.857",
					"3Y": "1.953",
					"4Y": "2.1",
					"5Y": "2.209",
					"6Y": "2.307",
					"7Y": "2.423",
					"8Y": "2.562",
					"9Y": "2.694",
					"10Y": "2.841",
					"15Y": "3.382",
					"20Y": "3.698",
					"25Y": "4.004",
					"30Y": "3.974",
					"40Y": "4.006"
				}
			},
			{
				"date": "2026-11-13",
				"values": {
					"1Y": "1.663",
					"2Y": "1.882",
					"3Y": "1.983",
					"4Y": "2.145",
					"5Y": "2.262",
					"6Y": "2.363",
					"7Y": "2.481",
					"8Y": "2.626",
					"9Y": "2.758",
					"10Y": "2.899",
					"15Y": "3.445",
					"20Y": "3.757",
					"25Y": "4.053",
					"30Y": "4.038",
					"40Y": "4.067"
				}
			},
			{
				"date": "2026-11-16",
				"values": {
					"1Y": "1.667",
					"2Y": "1.878",
					"3Y": "1.979",
					"4Y": "2.147",
					"5Y": "2.27",
					"6Y": "2.368",
					"7Y": "2.494",
					"8Y": "2.641",
					"9Y": "2.78",
					"10Y": "2.927",
					"15Y": "3.475",
					"20Y": "3.779",
					"25Y": "4.079",
					"30Y": "4.062",
					"40Y": "4.091"
				}
			},
			{
				"date": "2026-11-17",
				"values": {
					"1Y": "1.67",
					"2Y": "1.878",
					"3Y": "1.985",
					"4Y": "2.154",
					"5Y": "2.274",
					"6Y": "2.373",
					"7Y": "2.496",
					"8Y": "2.641",
					"9Y": "2.779",
					"10Y": "2.925",
					"15Y": "3.488",
					"20Y": "3.787",
					"25Y": "4.088",
					"30Y": "4.069",
					"40Y": "4.101"
				}
			},
			{
				"date": "2026-11-18",
				"values": {
					"1Y": "1.672",
					"2Y": "1.872",
					"3Y": "1.979",
					"4Y": "2.148",
					"5Y": "2.268",
					"6Y": "2.363",
					"7Y": "2.483",
					"8Y": "2.634",
					"9Y": "2.77",
					"10Y": "2.916",
					"15Y": "3.488",
					"20Y": "3.797",
					"25Y": "4.096",
					"30Y": "4.082",
					"40Y": "4.128"
				}
			},
			{
				"date": "2026-11-19",
				"values": {
					"1Y": "1.659",
					"2Y": "1.853",
					"3Y": "1.954",
					"4Y": "2.118",
					"5Y": "2.235",
					"6Y": "2.326",
					"7Y": "2.448",
					"8Y": "2.599",
					"9Y": "2.731",
					"10Y": "2.87",
					"15Y": "3.431",
					"20Y": "3.745",
					"25Y": "4.038",
					"30Y": "4.03",
					"40Y": "4.092"
				}
			}
		];
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/japan/reader.ts
function difference(current, previous) {
	const precision = Math.max(current.split(".")[1]?.length ?? 0, previous.split(".")[1]?.length ?? 0);
	const scaled = (value) => {
		const [whole, fraction = ""] = value.replace(/^-/, "").split(".");
		return BigInt(whole + fraction.padEnd(precision, "0")) * (value.startsWith("-") ? -1n : 1n);
	};
	const delta = scaled(current) - scaled(previous);
	const digits = (delta < 0n ? -delta : delta).toString().padStart(precision + 1, "0");
	const magnitude = precision ? `${digits.slice(0, -precision)}.${digits.slice(-precision)}` : digits;
	return `${delta > 0n ? "+" : delta < 0n ? "-" : ""}${magnitude} pp`;
}
/** Only this build's captured MOF observations are admitted. No caller object is inspected. */
function readJapanTreasury(...external) {
	if (external.length !== 0) throw new Error("Bundled MOF data only");
	if (schema$4 !== "stockpin.mof-jgb-capture.v1" || unit$3 !== "percent" || tenors.join(",") !== JAPAN_TREASURY_TENORS.join(",")) throw new Error("Invalid MOF capture");
	let previousDate = "";
	const observations = observations$3.map((observation) => {
		const date = observation.date;
		if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date || date <= previousDate) throw new Error("Invalid MOF date");
		previousDate = date;
		if (Object.keys(observation.values).sort().join(",") !== [...JAPAN_TREASURY_TENORS].sort().join(",") || !JAPAN_TREASURY_TENORS.every((tenor) => decimal$1(observation.values[tenor]))) throw new Error("Invalid MOF yields");
		return Object.freeze({
			date,
			values: Object.freeze({ ...observation.values })
		});
	});
	if (!observations.length) throw new Error("Missing MOF observations");
	const latest = observations[observations.length - 1], previous = observations.at(-2);
	return Object.freeze({
		sourceUrl: sourceUrl$1,
		methodologyUrl,
		receivedAt: receivedAt$3,
		sourceUpdatedAt,
		asOf: latest.date,
		observations: Object.freeze(observations),
		rows: Object.freeze(JAPAN_TREASURY_TENORS.map((tenor) => Object.freeze({
			id: `treasury-jp:${tenor}`,
			tenor,
			label: `${tenor.slice(0, -1)}년`,
			rawValue: latest.values[tenor],
			comparisonDate: previous?.date ?? null,
			changeText: previous ? difference(latest.values[tenor], previous.values[tenor]) : null
		})))
	});
}
var JAPAN_TREASURY_TENORS, JAPAN_TREASURY_INTEREST_IDS, decimal$1;
function init_reader$1() {
	return (init_reader$1 = __esmMin((() => {
		init_mof_jgb_capture();
		JAPAN_TREASURY_TENORS = Object.freeze([
			"1Y",
			"2Y",
			"3Y",
			"4Y",
			"5Y",
			"6Y",
			"7Y",
			"8Y",
			"9Y",
			"10Y",
			"15Y",
			"20Y",
			"25Y",
			"30Y",
			"40Y"
		]);
		JAPAN_TREASURY_INTEREST_IDS = Object.freeze(JAPAN_TREASURY_TENORS.map((tenor) => `treasury-jp:${tenor}`));
		decimal$1 = (value) => typeof value === "string" && /^-?\d+(?:\.\d+)?$/.test(value) && Number.isFinite(Number(value));
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/china/chinabond-government-capture.json
var schema$3, sourceUrl, provider, curveName, currency, unit$2, curveKind, extractionMethod, sourceOriginalHtmlVerified, receivedAt$2, publicationTime$1, automaticRefresh$2, observations$2, sourceBodySha256, sourceBodyBytes, httpStatus;
function init_chinabond_government_capture() {
	return (init_chinabond_government_capture = __esmMin((() => {
		schema$3 = "stockpin.chinabond-government-extract.v1";
		sourceUrl = "https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/more?locale=en_US";
		provider = "CCDC";
		curveName = "ChinaBond Government Bond Yield Curve";
		currency = "CNY";
		unit$2 = "annual-percent";
		curveKind = "yield-to-maturity";
		extractionMethod = "preserved-direct-html-government-table";
		sourceOriginalHtmlVerified = true;
		receivedAt$2 = "2026-11-29T07:23:15.767Z";
		publicationTime$1 = null;
		automaticRefresh$2 = false;
		observations$2 = [{
			"date": "2026-11-27",
			"values": {
				"3M": "1.2000",
				"6M": "1.2080",
				"1Y": "1.1838",
				"3Y": "1.2179",
				"5Y": "1.3322",
				"7Y": "1.4299",
				"10Y": "1.5972",
				"30Y": "2.0732"
			}
		}];
		sourceBodySha256 = "6476bb6a330108afc4ff461aa5f789cce5437ce114f803cfaad9c653b8ccaf04";
		sourceBodyBytes = 17843;
		httpStatus = 200;
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-treasury/china/chinabond-government.ts
/** One government-YTM table from the preserved direct HTTP body. No bank/CP or invented history. */
function readChinaTreasury(...external) {
	if (external.length) throw Error("Bundled CCDC government extraction only");
	if (schema$3 !== "stockpin.chinabond-government-extract.v1" || sourceUrl !== "https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/more?locale=en_US" || provider !== "CCDC" || curveName !== "ChinaBond Government Bond Yield Curve" || currency !== "CNY" || unit$2 !== "annual-percent" || curveKind !== "yield-to-maturity" || extractionMethod !== "preserved-direct-html-government-table" || !isUTCReceivedAt(receivedAt$2) || receivedAt$2 !== "2026-11-29T07:23:15.767Z" || publicationTime$1 !== null || sourceOriginalHtmlVerified !== true || automaticRefresh$2 !== false || httpStatus !== 200 || sourceBodyBytes !== 17843 || sourceBodySha256 !== "6476bb6a330108afc4ff461aa5f789cce5437ce114f803cfaad9c653b8ccaf04") throw Error("Invalid CCDC government extraction");
	if (observations$2.length !== 1) throw Error("Single-source-date contract changed");
	const observation = observations$2[0];
	if (!isObservationDate(observation.date) || observation.date !== "2026-11-27" || observation.date > receivedAt$2.slice(0, 10) || Object.keys(observation.values).sort().join(",") !== [...CHINA_TREASURY_TENORS].sort().join(",")) throw Error("Invalid CCDC dated tenors");
	for (const t of CHINA_TREASURY_TENORS) if (!/^-?(?:0|[1-9]\d{0,2})\.\d{4}$/.test(observation.values[t]) || !Number.isFinite(Number(observation.values[t]))) throw Error("Invalid CCDC government yields");
	const observations = Object.freeze([Object.freeze({
		date: observation.date,
		values: Object.freeze({ ...observation.values })
	})]);
	return Object.freeze({
		sourceUrl,
		curveName,
		curveKind,
		currency,
		asOf: observation.date,
		receivedAt: receivedAt$2,
		publicationTime: null,
		automaticRefresh: false,
		sourceOriginalHtmlVerified: true,
		sourceBodySha256,
		observations,
		rows: Object.freeze(CHINA_TREASURY_TENORS.map((t) => Object.freeze({
			id: `treasury-cn:${t}`,
			tenor: t,
			label: `중국 국채 ${t.slice(0, -1)}${t.endsWith("M") ? "개월" : "년"}`,
			value: observation.values[t],
			comparisonDate: null,
			changeText: null
		})))
	});
}
var CHINA_TREASURY_TENORS, CHINA_TREASURY_DEFAULT_TENORS, CHINA_TREASURY_INTEREST_IDS;
function init_chinabond_government() {
	return (init_chinabond_government = __esmMin((() => {
		init_chinabond_government_capture();
		CHINA_TREASURY_TENORS = Object.freeze([
			"3M",
			"6M",
			"1Y",
			"3Y",
			"5Y",
			"7Y",
			"10Y",
			"30Y"
		]);
		CHINA_TREASURY_DEFAULT_TENORS = Object.freeze([
			"1Y",
			"3Y",
			"5Y",
			"10Y",
			"30Y"
		]);
		CHINA_TREASURY_INTEREST_IDS = Object.freeze(CHINA_TREASURY_TENORS.map((t) => `treasury-cn:${t}`));
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/personal-wti-observation.json
var personal_wti_observation_default;
function init_personal_wti_observation() {
	return (init_personal_wti_observation = __esmMin((() => {
		personal_wti_observation_default = {
			schema: "personal-wti-daily-v1",
			series: "DCOILWTICO",
			instrument: "WTI spot Cushing Oklahoma",
			unit: "USD/barrel",
			source: "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO",
			receivedAt: "2026-11-22T03:54:51.411485+00:00",
			observations: [{
				"date": "2026-11-16",
				"close": "89.24"
			}, {
				"date": "2026-11-17",
				"close": "89.53"
			}],
			rawSha256: "10ff6925e3b8a4bcf7f6968f51936a8fc9d841daa29ceaedada058690a06b3c9"
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/opinet-dubai-capture.json
var opinet_dubai_capture_default;
function init_opinet_dubai_capture() {
	return (init_opinet_dubai_capture = __esmMin((() => {
		opinet_dubai_capture_default = {
			schema: "opinet-dubai-spot-assessment-v1",
			instrument: "Singapore Dubai spot assessment",
			estimated: true,
			unit: "USD/barrel",
			source: "https://www.opinet.co.kr/glopcoilSelect.do",
			receivedAt: "2026-11-23T04:28:11.914880+00:00",
			rawSha256: "8df5957bb33c236f0a69ea26334866c58794605f6f04b9c0c3b7d9a66b1e288f",
			sourceBody: "tbody2",
			publicationTime: null,
			automaticRefresh: false,
			observations: [{
				"date": "2026-11-19",
				"close": "88.61",
				"rawDate": "26년11월19일"
			}, {
				"date": "2026-11-20",
				"close": "87.41",
				"rawDate": "26년11월20일"
			}]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/wti-snapshot.ts
function record$1(v) {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}
/** Daily WTI spot prices can be negative; an unknown quote is not zero. */
function readWtiSnapshot(value) {
	if (!record$1(value) || value.schema !== "personal-wti-daily-v1" || value.series !== "DCOILWTICO" || value.instrument !== "WTI spot Cushing Oklahoma" || value.unit !== "USD/barrel" || value.source !== "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO" || !isUTCReceivedAt(value.receivedAt) || typeof value.rawSha256 !== "string" || !/^[a-f0-9]{64}$/.test(value.rawSha256) || !Array.isArray(value.observations) || value.observations.length !== 2) return null;
	const rows = [];
	for (const row of value.observations) {
		if (!record$1(row) || !isObservationDate(row.date) || row.date > value.receivedAt.slice(0, 10) || typeof row.close !== "string" || row.close.length > 32 || !/^-?(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.close)) return null;
		rows.push(Object.freeze({
			date: row.date,
			close: row.close
		}));
	}
	if (rows[0].date >= rows[1].date) return null;
	return Object.freeze({
		previous: rows[0],
		latest: rows[1],
		receivedAt: value.receivedAt,
		source: value.source
	});
}
function wtiSnapshotComparison(quote) {
	const prior = quote.previous.close, delta = addDecimalStrings(quote.latest.close, prior.startsWith("-") ? prior.slice(1) : "-" + prior);
	return {
		delta,
		percent: decimalRatioPercent(delta, prior)
	};
}
function init_wti_snapshot() {
	return (init_wti_snapshot = __esmMin((() => {
		init_portfolio();
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/opinet-dubai.ts
/** Published spot assessments, not executed trades, swaps or monthly averages. */
function readDubaiSpot(value = opinet_dubai_capture_default) {
	if (!record(value) || value.schema !== "opinet-dubai-spot-assessment-v1" || value.instrument !== "Singapore Dubai spot assessment" || value.estimated !== true || value.unit !== "USD/barrel" || value.source !== "https://www.opinet.co.kr/glopcoilSelect.do" || value.sourceBody !== "tbody2" || value.publicationTime !== null || value.automaticRefresh !== false || !isUTCReceivedAt(value.receivedAt) || typeof value.rawSha256 !== "string" || !/^[a-f0-9]{64}$/.test(value.rawSha256) || !Array.isArray(value.observations) || value.observations.length !== 2) return null;
	const rows = [];
	for (const row of value.observations) {
		if (!record(row) || !isObservationDate(row.date) || row.date > value.receivedAt.slice(0, 10) || typeof row.close !== "string" || row.close.length > 32 || !/^-?(?:0|[1-9]\d*)(?:\.\d{1,8})?$/.test(row.close)) return null;
		rows.push(Object.freeze({
			date: row.date,
			close: row.close
		}));
	}
	if (rows[0].date >= rows[1].date) return null;
	return Object.freeze({
		previous: rows[0],
		latest: rows[1],
		receivedAt: value.receivedAt,
		source: value.source
	});
}
function dubaiSpotComparison(quote) {
	const prior = quote.previous.close, delta = addDecimalStrings(quote.latest.close, prior.startsWith("-") ? prior.slice(1) : "-" + prior);
	return {
		delta,
		percent: decimalRatioPercent(delta, prior)
	};
}
var DUBAI_SPOT_ID, DUBAI_SPOT_SOURCE, record;
function init_opinet_dubai() {
	return (init_opinet_dubai = __esmMin((() => {
		init_opinet_dubai_capture();
		init_portfolio();
		DUBAI_SPOT_ID = "commodity:dubai-spot";
		DUBAI_SPOT_SOURCE = "https://www.opinet.co.kr/glopcoilSelect.do";
		record = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/npay-commodity-capture.json
var npay_commodity_capture_default;
function init_npay_commodity_capture() {
	return (init_npay_commodity_capture = __esmMin((() => {
		npay_commodity_capture_default = {
			schema: "stockpin.npay-commodity-capture.v1",
			mode: "stored-public-reference",
			automaticRefresh: false,
			items: [
				{
					"code": "GCcv1",
					"quote": {
						"categoryType": "metals",
						"stockExchangeType": {
							"code": "CMX",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "뉴욕상품거래소",
							"nameEng": "Commodity Exchange",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "COMEX"
						},
						"reutersCode": "GCcv1",
						"symbolCode": "GC",
						"name": "국제 금",
						"fullName": "국제 금",
						"nameEng": "COMEX 100oz Gold cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": 10,
						"delayTimeName": "10분 지연",
						"description": "뉴욕상품거래소(COMEX)에서 거래되는 금 선물의 최근월물 가격으로, 순도 99.5% 이상으로 정제된 바 형태의 실물 인수도가 가능한 상품 (계약단위: 100 트로이온스)",
						"localTradedAt": "2026-11-22T21:20:11-06:00",
						"closePrice": "3,604.40",
						"fluctuations": "89.00",
						"fluctuationsRatio": "2.53",
						"fluctuationsType": {
							"code": "2",
							"text": "상승",
							"name": "RISING"
						},
						"marketStatus": "OPEN",
						"priceDataType": "DELAYED_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/metals/GCcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/metals/GCcv1",
						"unit": "USD/OZS",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": {
							"line": {
								"day": "https://financial-vn.pstatic.net/chart/mobile/world/day/GCcv1_end.png",
								"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/GCcv1_end.png",
								"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/GCcv1_end.png",
								"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/GCcv1_end.png",
								"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/GCcv1_end.png",
								"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/GCcv1_end.png"
							},
							"mini": {
								"transparent": "https://financial-vn.pstatic.net/chart/mobile/world/day/GCcv1_transparent.png",
								"dayUp": "https://financial-vn.pstatic.net/chart/mobile/world/day/GCcv1_end_up.png",
								"dayUpTablet": "https://financial-vn.pstatic.net/chart/mobile/world/day/GCcv1_end_up_tablet.png"
							}
						},
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "3570.50",
						"highPrice": "3629.60",
						"lowPrice": "3552.30",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/metals/GCcv1",
						"highPriceOf52Weeks": "5,626.80"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/metals",
					"quoteReceivedAt": "2026-11-23T03:30:47.531392+00:00",
					"quoteRawSha256": "5b30768ecf781dbef70e43c8647be3aa629a0fbec66944404950b9d43176b749",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "3,515.40",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-170.10",
							"fluctuationsRatio": "-4.62",
							"openPrice": "3,633.80",
							"highPrice": "3,638.10",
							"lowPrice": "3,502.90"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "3,685.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-56.40",
							"fluctuationsRatio": "-1.51",
							"openPrice": "3,730.30",
							"highPrice": "3,759.50",
							"lowPrice": "3,620.60"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "3,741.90",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-122.30",
							"fluctuationsRatio": "-3.17",
							"openPrice": "3,855.20",
							"highPrice": "3,859.30",
							"lowPrice": "3,721.80"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "3,864.20",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "11.20",
							"fluctuationsRatio": "0.29",
							"openPrice": "3,859.50",
							"highPrice": "3,894.00",
							"lowPrice": "3,839.20"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "3,853.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-33.30",
							"fluctuationsRatio": "-0.86",
							"openPrice": "3,869.70",
							"highPrice": "3,904.30",
							"lowPrice": "3,835.20"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "3,886.30",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "1.00",
							"fluctuationsRatio": "0.03",
							"openPrice": "3,883.30",
							"highPrice": "3,927.20",
							"lowPrice": "3,871.10"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "3,885.30",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-115.20",
							"fluctuationsRatio": "-2.88",
							"openPrice": "3,994.00",
							"highPrice": "4,005.90",
							"lowPrice": "3,856.70"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "4,000.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-29.70",
							"fluctuationsRatio": "-0.74",
							"openPrice": "4,043.70",
							"highPrice": "4,074.70",
							"lowPrice": "3,989.60"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "4,030.20",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-84.30",
							"fluctuationsRatio": "-2.05",
							"openPrice": "4,149.00",
							"highPrice": "4,156.20",
							"lowPrice": "4,020.80"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "4,114.50",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "39.60",
							"fluctuationsRatio": "0.97",
							"openPrice": "4,074.30",
							"highPrice": "4,157.70",
							"lowPrice": "4,062.50"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/metals/GCcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.160823+00:00",
					"historyRawSha256": "1c639f91c9ee873cea4249ee4a310457ae34e8d40f42b2282a54396586ec48c2"
				},
				{
					"code": "SIcv1",
					"quote": {
						"categoryType": "metals",
						"stockExchangeType": {
							"code": "CMX",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "뉴욕상품거래소",
							"nameEng": "Commodity Exchange",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "COMEX"
						},
						"reutersCode": "SIcv1",
						"symbolCode": "SI",
						"name": "은",
						"fullName": "은",
						"nameEng": "COMEX 5000ox Silver cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": 10,
						"delayTimeName": "10분 지연",
						"description": "뉴욕상품거래소(COMEX)에서 거래되는 은 선물의 최근월물 가격으로, 순도 99.99% 이상으로 정제된 바 형태의 실물 인수도가 가능한 상품 (계약단위: 5,000 트로이온스)",
						"localTradedAt": "2026-11-22T21:20:11-06:00",
						"closePrice": "42.06",
						"fluctuations": "0.99",
						"fluctuationsRatio": "2.40",
						"fluctuationsType": {
							"code": "2",
							"text": "상승",
							"name": "RISING"
						},
						"marketStatus": "OPEN",
						"priceDataType": "DELAYED_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/metals/SIcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/metals/SIcv1",
						"unit": "USD/OZS",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": {
							"line": {
								"day": "https://financial-vn.pstatic.net/chart/mobile/world/day/SIcv1_end.png",
								"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/SIcv1_end.png",
								"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/SIcv1_end.png",
								"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/SIcv1_end.png",
								"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/SIcv1_end.png",
								"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/SIcv1_end.png"
							},
							"mini": {
								"transparent": "https://financial-vn.pstatic.net/chart/mobile/world/day/SIcv1_transparent.png",
								"dayUp": "https://financial-vn.pstatic.net/chart/mobile/world/day/SIcv1_end_up.png",
								"dayUpTablet": "https://financial-vn.pstatic.net/chart/mobile/world/day/SIcv1_end_up_tablet.png"
							}
						},
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "41.60",
						"highPrice": "42.43",
						"lowPrice": "41.40",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/metals/SIcv1",
						"highPriceOf52Weeks": "121.79"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/metals",
					"quoteReceivedAt": "2026-11-23T03:30:47.531392+00:00",
					"quoteRawSha256": "5b30768ecf781dbef70e43c8647be3aa629a0fbec66944404950b9d43176b749",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "41.07",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-3.29",
							"fluctuationsRatio": "-7.41",
							"openPrice": "42.86",
							"highPrice": "43.18",
							"lowPrice": "40.62"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "44.36",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.70",
							"fluctuationsRatio": "-1.55",
							"openPrice": "45.03",
							"highPrice": "45.79",
							"lowPrice": "42.69"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "45.06",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.30",
							"fluctuationsRatio": "-4.85",
							"openPrice": "47.41",
							"highPrice": "47.53",
							"lowPrice": "44.66"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "47.36",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.50",
							"fluctuationsRatio": "1.06",
							"openPrice": "46.93",
							"highPrice": "47.92",
							"lowPrice": "46.76"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "46.86",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.26",
							"fluctuationsRatio": "-4.61",
							"openPrice": "48.40",
							"highPrice": "49.01",
							"lowPrice": "46.46"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "49.12",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.94",
							"fluctuationsRatio": "-1.89",
							"openPrice": "50.01",
							"highPrice": "50.73",
							"lowPrice": "48.41"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "50.07",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-1.94",
							"fluctuationsRatio": "-3.72",
							"openPrice": "51.64",
							"highPrice": "51.95",
							"lowPrice": "49.67"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "52.00",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.78",
							"fluctuationsRatio": "1.52",
							"openPrice": "51.52",
							"highPrice": "53.18",
							"lowPrice": "51.42"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "51.23",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-1.47",
							"fluctuationsRatio": "-2.79",
							"openPrice": "53.52",
							"highPrice": "53.78",
							"lowPrice": "51.11"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "52.69",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.75",
							"fluctuationsRatio": "1.45",
							"openPrice": "51.61",
							"highPrice": "53.58",
							"lowPrice": "51.42"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/metals/SIcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.189025+00:00",
					"historyRawSha256": "202854290a1f948c379885dd42731d136bc0d9a59a02da54cf98408305218df5"
				},
				{
					"code": "CLcv1",
					"quote": {
						"categoryType": "energy",
						"stockExchangeType": {
							"code": "NYM",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "뉴욕상업거래소",
							"nameEng": "New York Mercantile Exchange",
							"nationCode": "USA",
							"stockType": "worldstock",
							"nationName": "미국",
							"name": "NYMEX"
						},
						"reutersCode": "CLcv1",
						"symbolCode": "CL",
						"name": "WTI",
						"fullName": "서부텍사스산 원유",
						"nameEng": "NYMEX Lt Crude Oil cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": 10,
						"delayTimeName": "10분 지연",
						"description": "뉴욕상업거래소(NYMEX)에서 거래되는 WTI(Western Texas Intermediate) 선물의 최근월물 가격으로, 세계 3대 유종 중 하나이며 국제 유가를 선도하는 지표임 (계약단위: 1,000 배럴)",
						"localTradedAt": "2026-11-22T21:20:16-06:00",
						"closePrice": "83.98",
						"fluctuations": "0.00",
						"fluctuationsRatio": "0.00",
						"fluctuationsType": {
							"code": "3",
							"text": "보합",
							"name": "UNCHANGED"
						},
						"marketStatus": "OPEN",
						"priceDataType": "DELAYED_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/energy/CLcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/energy/CLcv1",
						"unit": "USD/BBL",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": {
							"line": {
								"day": "https://financial-vn.pstatic.net/chart/mobile/world/day/CLcv1_end.png",
								"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/CLcv1_end.png",
								"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/CLcv1_end.png",
								"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/CLcv1_end.png",
								"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/CLcv1_end.png",
								"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/CLcv1_end.png"
							},
							"mini": {
								"transparent": "https://financial-vn.pstatic.net/chart/mobile/world/day/CLcv1_transparent.png",
								"dayUp": "https://financial-vn.pstatic.net/chart/mobile/world/day/CLcv1_end_up.png",
								"dayUpTablet": "https://financial-vn.pstatic.net/chart/mobile/world/day/CLcv1_end_up_tablet.png"
							}
						},
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "0.00",
						"highPrice": "0.00",
						"lowPrice": "0.00",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/energy/CLcv1",
						"highPriceOf52Weeks": "119.48"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/energy",
					"quoteReceivedAt": "2026-11-23T03:30:47.547299+00:00",
					"quoteRawSha256": "ca5371a18f2bf2da14297d71221566e7af70fe56e876ffffc0d64fc60b6f7959",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "83.98",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.77",
							"fluctuationsRatio": "0.93",
							"openPrice": "83.68",
							"highPrice": "84.35",
							"lowPrice": "81.55"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "83.21",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.05",
							"fluctuationsRatio": "-0.06",
							"openPrice": "82.82",
							"highPrice": "84.88",
							"lowPrice": "82.60"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "83.26",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.75",
							"fluctuationsRatio": "-3.20",
							"openPrice": "85.75",
							"highPrice": "85.95",
							"lowPrice": "81.97"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "86.01",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.29",
							"fluctuationsRatio": "0.34",
							"openPrice": "85.16",
							"highPrice": "87.38",
							"lowPrice": "84.68"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "85.72",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.84",
							"fluctuationsRatio": "-3.21",
							"openPrice": "88.65",
							"highPrice": "89.49",
							"lowPrice": "85.02"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "88.56",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.18",
							"fluctuationsRatio": "-0.20",
							"openPrice": "88.79",
							"highPrice": "89.64",
							"lowPrice": "87.80"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "88.74",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "2.21",
							"fluctuationsRatio": "2.55",
							"openPrice": "86.50",
							"highPrice": "89.15",
							"lowPrice": "85.13"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "86.53",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.49",
							"fluctuationsRatio": "0.57",
							"openPrice": "86.43",
							"highPrice": "88.74",
							"lowPrice": "85.81"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "86.04",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.81",
							"fluctuationsRatio": "-0.93",
							"openPrice": "86.43",
							"highPrice": "86.93",
							"lowPrice": "83.88"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "86.85",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-3.98",
							"fluctuationsRatio": "-4.38",
							"openPrice": "90.83",
							"highPrice": "91.42",
							"lowPrice": "85.02"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/energy/CLcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.208833+00:00",
					"historyRawSha256": "f969dc5f3e8a269966ac196915dbab7fb3b83f75f7d206e6b471ad08e8303996"
				},
				{
					"code": "LCOcv1",
					"quote": {
						"categoryType": "energy",
						"stockExchangeType": {
							"code": "IEU",
							"zoneId": "Europe/London",
							"nationType": "GBR",
							"delayTime": 10,
							"startTime": "",
							"endTime": "",
							"closePriceSendTime": "",
							"nameKor": "유럽 ICE선물거래소",
							"nameEng": "Intercontinental Exchange Futures Europe",
							"nationCode": "GBR",
							"stockType": "worldstock",
							"nationName": "영국",
							"name": "ICE_EUROPE"
						},
						"reutersCode": "LCOcv1",
						"symbolCode": "BRN",
						"name": "브렌트유",
						"fullName": "브렌트유",
						"nameEng": "ICE Brent Crude Oil cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": 10,
						"delayTimeName": "10분 지연",
						"description": "ICE 선물거래소에서 거래되는 영국 브렌트유 선물의 최근월물 가격으로, 세계 3대 유종 중 하나임 (계약단위: 1,000 배럴)",
						"localTradedAt": "2026-11-23T03:20:16Z",
						"closePrice": "92.40",
						"fluctuations": "-0.17",
						"fluctuationsRatio": "-0.18",
						"fluctuationsType": {
							"code": "5",
							"text": "하락",
							"name": "FALLING"
						},
						"marketStatus": "OPEN",
						"priceDataType": "DELAYED_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/energy/LCOcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/energy/LCOcv1",
						"unit": "USD/BBL",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": {
							"line": {
								"day": "https://financial-vn.pstatic.net/chart/mobile/world/day/LCOcv1_end.png",
								"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/LCOcv1_end.png",
								"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/LCOcv1_end.png",
								"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/LCOcv1_end.png",
								"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/LCOcv1_end.png",
								"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/LCOcv1_end.png"
							},
							"mini": {
								"transparent": "https://financial-vn.pstatic.net/chart/mobile/world/day/LCOcv1_transparent.png",
								"dayUp": "https://financial-vn.pstatic.net/chart/mobile/world/day/LCOcv1_end_up.png",
								"dayUpTablet": "https://financial-vn.pstatic.net/chart/mobile/world/day/LCOcv1_end_up_tablet.png"
							}
						},
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "92.20",
						"highPrice": "92.48",
						"lowPrice": "91.57",
						"month": "27.01.",
						"newPcUrl": "https://stock.naver.com/marketindex/energy/LCOcv1",
						"highPriceOf52Weeks": "119.50"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/energy",
					"quoteReceivedAt": "2026-11-23T03:30:47.547299+00:00",
					"quoteRawSha256": "ca5371a18f2bf2da14297d71221566e7af70fe56e876ffffc0d64fc60b6f7959",
					"history": [
						{
							"localTradedAt": "2026-11-20T23:00:00Z",
							"closePrice": "92.57",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.59",
							"fluctuationsRatio": "0.64",
							"openPrice": "92.38",
							"highPrice": "93.07",
							"lowPrice": "90.06"
						},
						{
							"localTradedAt": "2026-11-19T23:00:00Z",
							"closePrice": "91.98",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.03",
							"fluctuationsRatio": "0.03",
							"openPrice": "91.40",
							"highPrice": "93.50",
							"lowPrice": "91.21"
						},
						{
							"localTradedAt": "2026-11-18T23:00:00Z",
							"closePrice": "91.95",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-1.19",
							"fluctuationsRatio": "-1.28",
							"openPrice": "93.36",
							"highPrice": "93.54",
							"lowPrice": "90.34"
						},
						{
							"localTradedAt": "2026-11-17T23:00:00Z",
							"closePrice": "93.14",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.70",
							"fluctuationsRatio": "0.76",
							"openPrice": "91.85",
							"highPrice": "94.18",
							"lowPrice": "91.26"
						},
						{
							"localTradedAt": "2026-11-16T23:00:00Z",
							"closePrice": "92.44",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-3.40",
							"fluctuationsRatio": "-3.55",
							"openPrice": "95.84",
							"highPrice": "96.77",
							"lowPrice": "91.74"
						},
						{
							"localTradedAt": "2026-11-13T23:00:00Z",
							"closePrice": "95.84",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.02",
							"fluctuationsRatio": "0.02",
							"openPrice": "95.84",
							"highPrice": "97.13",
							"lowPrice": "95.06"
						},
						{
							"localTradedAt": "2026-11-12T23:00:00Z",
							"closePrice": "95.82",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "3.06",
							"fluctuationsRatio": "3.30",
							"openPrice": "92.22",
							"highPrice": "96.28",
							"lowPrice": "91.19"
						},
						{
							"localTradedAt": "2026-11-11T23:00:00Z",
							"closePrice": "92.76",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "1.27",
							"fluctuationsRatio": "1.39",
							"openPrice": "92.00",
							"highPrice": "94.73",
							"lowPrice": "91.44"
						},
						{
							"localTradedAt": "2026-11-10T23:00:00Z",
							"closePrice": "91.49",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-1.08",
							"fluctuationsRatio": "-1.17",
							"openPrice": "92.45",
							"highPrice": "92.84",
							"lowPrice": "89.16"
						},
						{
							"localTradedAt": "2026-11-09T23:00:00Z",
							"closePrice": "92.57",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-5.75",
							"fluctuationsRatio": "-5.85",
							"openPrice": "98.20",
							"highPrice": "98.43",
							"lowPrice": "90.56"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/energy/LCOcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.232036+00:00",
					"historyRawSha256": "a58bbc6ad1af48719d277f7155f1307593a54c81037685bd199cb525efa59048"
				},
				{
					"code": "NGcv1",
					"quote": {
						"categoryType": "energy",
						"stockExchangeType": {
							"code": "NYM",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "뉴욕상업거래소",
							"nameEng": "New York Mercantile Exchange",
							"nationCode": "USA",
							"stockType": "worldstock",
							"nationName": "미국",
							"name": "NYMEX"
						},
						"reutersCode": "NGcv1",
						"symbolCode": "NG",
						"name": "천연가스",
						"fullName": "천연가스",
						"nameEng": "NYMEX Natural Gas cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": null,
						"delayTimeName": null,
						"description": "뉴욕상업거래소(NYMEX)에서 거래되는 천연가스 선물의 최근월물 가격으로, 천연적으로 지하에서 발생하는 가연성 가스 (계약단위: 10,000 MMBtu)",
						"localTradedAt": "2026-11-20T16:00:00-06:00",
						"closePrice": "3.41",
						"fluctuations": "0.14",
						"fluctuationsRatio": "4.38",
						"fluctuationsType": {
							"code": "2",
							"text": "상승",
							"name": "RISING"
						},
						"marketStatus": null,
						"priceDataType": "CLOSING_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/energy/NGcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/energy/NGcv1",
						"unit": "USD/MMBTU",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": { "line": {
							"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/NGcv1_end.png",
							"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/NGcv1_end.png",
							"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/NGcv1_end.png",
							"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/NGcv1_end.png",
							"year5": "https://financial-vn.pstatic.net/chart/mobile/world/area/year5/NGcv1_end.png",
							"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/NGcv1_end.png"
						} },
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "3.25",
						"highPrice": "3.47",
						"lowPrice": "3.15",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/energy/NGcv1",
						"highPriceOf52Weeks": "5.65"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/energy",
					"quoteReceivedAt": "2026-11-23T03:30:47.547299+00:00",
					"quoteRawSha256": "ca5371a18f2bf2da14297d71221566e7af70fe56e876ffffc0d64fc60b6f7959",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "3.41",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.14",
							"fluctuationsRatio": "4.38",
							"openPrice": "3.25",
							"highPrice": "3.47",
							"lowPrice": "3.15"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "3.27",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.10",
							"fluctuationsRatio": "-3.08",
							"openPrice": "3.38",
							"highPrice": "3.42",
							"lowPrice": "3.24"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "3.37",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.16",
							"fluctuationsRatio": "5.11",
							"openPrice": "3.20",
							"highPrice": "3.42",
							"lowPrice": "3.15"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "3.21",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.09",
							"fluctuationsRatio": "2.75",
							"openPrice": "3.12",
							"highPrice": "3.24",
							"lowPrice": "3.05"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "3.12",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.11",
							"fluctuationsRatio": "-3.34",
							"openPrice": "3.18",
							"highPrice": "3.19",
							"lowPrice": "3.09"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "3.23",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.11",
							"fluctuationsRatio": "-3.29",
							"openPrice": "3.36",
							"highPrice": "3.37",
							"lowPrice": "3.21"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "3.34",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.13",
							"fluctuationsRatio": "3.89",
							"openPrice": "3.24",
							"highPrice": "3.38",
							"lowPrice": "3.23"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "3.22",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.08",
							"fluctuationsRatio": "-2.46",
							"openPrice": "3.30",
							"highPrice": "3.40",
							"lowPrice": "3.18"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "3.30",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.08",
							"fluctuationsRatio": "2.42",
							"openPrice": "3.21",
							"highPrice": "3.33",
							"lowPrice": "3.20"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "3.22",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.22",
							"fluctuationsRatio": "7.34",
							"openPrice": "3.03",
							"highPrice": "3.24",
							"lowPrice": "2.99"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/energy/NGcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.262059+00:00",
					"historyRawSha256": "b8aee7eb2f9489fa98f2dedb5251a5e5eecf6d43fa4833065ac97ecab104cdb9"
				},
				{
					"code": "HGcv1",
					"quote": {
						"categoryType": "metals",
						"stockExchangeType": {
							"code": "CMX",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "뉴욕상품거래소",
							"nameEng": "Commodity Exchange",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "COMEX"
						},
						"reutersCode": "HGcv1",
						"symbolCode": "HG",
						"name": "구리(선물)",
						"fullName": "구리(선물)",
						"nameEng": "COMEX HG Copper cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": 10,
						"delayTimeName": "10분 지연",
						"description": "뉴욕상품거래소(COMEX)에서 거래되는 구리 선물의 최근월물 가격 (계약단위: 25,000 파운드)",
						"localTradedAt": "2026-11-22T21:20:11-06:00",
						"closePrice": "5.5335",
						"fluctuations": "0.0485",
						"fluctuationsRatio": "0.88",
						"fluctuationsType": {
							"code": "2",
							"text": "상승",
							"name": "RISING"
						},
						"marketStatus": "OPEN",
						"priceDataType": "DELAYED_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/metals/HGcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/metals/HGcv1",
						"unit": "USD/LBS",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": {
							"line": {
								"day": "https://financial-vn.pstatic.net/chart/mobile/world/day/HGcv1_end.png",
								"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/HGcv1_end.png",
								"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/HGcv1_end.png",
								"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/HGcv1_end.png",
								"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/HGcv1_end.png",
								"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/HGcv1_end.png"
							},
							"mini": {
								"transparent": "https://financial-vn.pstatic.net/chart/mobile/world/day/HGcv1_transparent.png",
								"dayUp": "https://financial-vn.pstatic.net/chart/mobile/world/day/HGcv1_end_up.png",
								"dayUpTablet": "https://financial-vn.pstatic.net/chart/mobile/world/day/HGcv1_end_up_tablet.png"
							}
						},
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "5.4725",
						"highPrice": "5.5815",
						"lowPrice": "5.4080",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/metals/HGcv1",
						"highPriceOf52Weeks": "6.9300"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/metals",
					"quoteReceivedAt": "2026-11-23T03:30:47.531392+00:00",
					"quoteRawSha256": "5b30768ecf781dbef70e43c8647be3aa629a0fbec66944404950b9d43176b749",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "5.4850",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.1485",
							"fluctuationsRatio": "-2.64",
							"openPrice": "5.5950",
							"highPrice": "5.6080",
							"lowPrice": "5.4390"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "5.6335",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.0350",
							"fluctuationsRatio": "-0.62",
							"openPrice": "5.6510",
							"highPrice": "5.7160",
							"lowPrice": "5.5775"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "5.6685",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.3175",
							"fluctuationsRatio": "-5.30",
							"openPrice": "6.0015",
							"highPrice": "6.0400",
							"lowPrice": "5.5835"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "5.9860",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.0215",
							"fluctuationsRatio": "-0.36",
							"openPrice": "5.9840",
							"highPrice": "6.0185",
							"lowPrice": "5.9460"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "6.0075",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.0830",
							"fluctuationsRatio": "-1.36",
							"openPrice": "6.0645",
							"highPrice": "6.0900",
							"lowPrice": "5.9760"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "6.0905",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.1055",
							"fluctuationsRatio": "-1.70",
							"openPrice": "6.1935",
							"highPrice": "6.2440",
							"lowPrice": "6.0480"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "6.1960",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.0940",
							"fluctuationsRatio": "-1.49",
							"openPrice": "6.2620",
							"highPrice": "6.2745",
							"lowPrice": "6.1410"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "6.2900",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.0555",
							"fluctuationsRatio": "0.89",
							"openPrice": "6.2685",
							"highPrice": "6.3340",
							"lowPrice": "6.2570"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "6.2345",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-0.1100",
							"fluctuationsRatio": "-1.73",
							"openPrice": "6.3820",
							"highPrice": "6.3960",
							"lowPrice": "6.2175"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "6.3445",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "0.1070",
							"fluctuationsRatio": "1.72",
							"openPrice": "6.2530",
							"highPrice": "6.3870",
							"lowPrice": "6.2375"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/metals/HGcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T03:34:24.287817+00:00",
					"historyRawSha256": "0d749d09c19cdaa897c0245e2c26ed37fb3af3c1b66aeb684add1c72b9e3bb05"
				},
				{
					"code": "Ccv1",
					"quote": {
						"categoryType": "agricultural",
						"stockExchangeType": {
							"code": "CBT",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "시카고상품거래소",
							"nameEng": "Chicago Board of Trade",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "CHICAGO"
						},
						"reutersCode": "Ccv1",
						"symbolCode": "ZC",
						"name": "옥수수",
						"fullName": "옥수수",
						"nameEng": "Corn (comp) cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": null,
						"delayTimeName": null,
						"description": "시카고상품거래소(CBOT)에서 거래되는 옥수수 선물의 최근월물 가격으로, 미국 농림부 장관이 지정한 No.1 ~  No.3 등급의 노란 옥수수 상품 (계약단위: 5,000 부셸) 주로 식용, 사료용으로 쓰이며 대체에너지 생산의 원자재로 사용됨",
						"localTradedAt": "2026-11-20T16:00:00-06:00",
						"closePrice": "434.50",
						"fluctuations": "-4.50",
						"fluctuationsRatio": "-1.03",
						"fluctuationsType": {
							"code": "5",
							"text": "하락",
							"name": "FALLING"
						},
						"marketStatus": null,
						"priceDataType": "CLOSING_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/agricultural/Ccv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/agricultural/Ccv1",
						"unit": "USc/BSH",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": { "line": {
							"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/Ccv1_end.png",
							"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/Ccv1_end.png",
							"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/Ccv1_end.png",
							"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/Ccv1_end.png",
							"year5": "https://financial-vn.pstatic.net/chart/mobile/world/area/year5/Ccv1_end.png",
							"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/Ccv1_end.png"
						} },
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "438.75",
						"highPrice": "439.75",
						"lowPrice": "433.75",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/agricultural/Ccv1",
						"highPriceOf52Weeks": "549.75"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/agricultural",
					"quoteReceivedAt": "2026-11-23T04:10:53.196683+00:00",
					"quoteRawSha256": "bd479d7b5b6201dcdd5b44f97f80820dce02fa6ba2554aabb2c9291469c6b1a5",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "434.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-4.50",
							"fluctuationsRatio": "-1.03",
							"openPrice": "438.75",
							"highPrice": "439.75",
							"lowPrice": "433.75"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "439.00",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "3.50",
							"fluctuationsRatio": "0.80",
							"openPrice": "435.75",
							"highPrice": "442.00",
							"lowPrice": "432.25"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "435.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-11.25",
							"fluctuationsRatio": "-2.52",
							"openPrice": "446.75",
							"highPrice": "447.75",
							"lowPrice": "434.25"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "446.75",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.00",
							"fluctuationsRatio": "-0.45",
							"openPrice": "448.50",
							"highPrice": "453.00",
							"lowPrice": "446.50"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "448.75",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "3.25",
							"fluctuationsRatio": "0.73",
							"openPrice": "446.00",
							"highPrice": "449.25",
							"lowPrice": "443.50"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "445.50",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "3.00",
							"fluctuationsRatio": "0.68",
							"openPrice": "442.25",
							"highPrice": "450.25",
							"lowPrice": "441.75"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "442.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-5.50",
							"fluctuationsRatio": "-1.23",
							"openPrice": "448.00",
							"highPrice": "449.00",
							"lowPrice": "442.25"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "448.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-1.00",
							"fluctuationsRatio": "-0.22",
							"openPrice": "449.50",
							"highPrice": "450.75",
							"lowPrice": "443.25"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "449.00",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "9.75",
							"fluctuationsRatio": "2.22",
							"openPrice": "439.25",
							"highPrice": "455.50",
							"lowPrice": "438.75"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "439.25",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.25",
							"fluctuationsRatio": "-0.51",
							"openPrice": "441.50",
							"highPrice": "443.75",
							"lowPrice": "438.00"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/agricultural/Ccv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T04:11:29.551582+00:00",
					"historyRawSha256": "b32bb602edbb57f0530360ce3322710ddbce50e700d9b16506cfade656380feb"
				},
				{
					"code": "Scv1",
					"quote": {
						"categoryType": "agricultural",
						"stockExchangeType": {
							"code": "CBT",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "시카고상품거래소",
							"nameEng": "Chicago Board of Trade",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "CHICAGO"
						},
						"reutersCode": "Scv1",
						"symbolCode": "ZS",
						"name": "대두",
						"fullName": "대두",
						"nameEng": "Soybeans (comp) cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": null,
						"delayTimeName": null,
						"description": "시카고상품거래소(CBOT)에서 거래되는 대두 선물의 최근월물 가격으로, 미국 농림부 장관이 지정한 No.1 ~  No.3 등급의 노란 대두 상품 (계약단위: 5,000 부셸) 주로 사료용으로 쓰이며 대체에너지(바이오 디젤)의 원자재로 사용됨",
						"localTradedAt": "2026-11-20T16:00:00-06:00",
						"closePrice": "1,220.75",
						"fluctuations": "13.25",
						"fluctuationsRatio": "1.10",
						"fluctuationsType": {
							"code": "2",
							"text": "상승",
							"name": "RISING"
						},
						"marketStatus": null,
						"priceDataType": "CLOSING_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/agricultural/Scv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/agricultural/Scv1",
						"unit": "USc/BSH",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": { "line": {
							"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/Scv1_end.png",
							"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/Scv1_end.png",
							"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/Scv1_end.png",
							"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/Scv1_end.png",
							"year5": "https://financial-vn.pstatic.net/chart/mobile/world/area/year5/Scv1_end.png",
							"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/Scv1_end.png"
						} },
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "1207.25",
						"highPrice": "1223.50",
						"lowPrice": "1203.25",
						"month": "27.01.",
						"newPcUrl": "https://stock.naver.com/marketindex/agricultural/Scv1",
						"highPriceOf52Weeks": "1,335.25"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/agricultural",
					"quoteReceivedAt": "2026-11-23T04:10:53.196683+00:00",
					"quoteRawSha256": "bd479d7b5b6201dcdd5b44f97f80820dce02fa6ba2554aabb2c9291469c6b1a5",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "1,220.75",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "13.25",
							"fluctuationsRatio": "1.10",
							"openPrice": "1,207.25",
							"highPrice": "1,223.50",
							"lowPrice": "1,203.25"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "1,207.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-9.25",
							"fluctuationsRatio": "-0.76",
							"openPrice": "1,216.25",
							"highPrice": "1,226.00",
							"lowPrice": "1,204.50"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "1,216.75",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-8.75",
							"fluctuationsRatio": "-0.71",
							"openPrice": "1,225.50",
							"highPrice": "1,229.75",
							"lowPrice": "1,211.75"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "1,225.50",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-3.50",
							"fluctuationsRatio": "-0.28",
							"openPrice": "1,227.25",
							"highPrice": "1,237.75",
							"lowPrice": "1,224.50"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "1,229.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.50",
							"fluctuationsRatio": "-0.20",
							"openPrice": "1,233.00",
							"highPrice": "1,234.75",
							"lowPrice": "1,223.00"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "1,231.50",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "12.50",
							"fluctuationsRatio": "1.03",
							"openPrice": "1,219.00",
							"highPrice": "1,240.75",
							"lowPrice": "1,218.75"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "1,227.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-2.00",
							"fluctuationsRatio": "-0.16",
							"openPrice": "1,230.50",
							"highPrice": "1,232.25",
							"lowPrice": "1,224.00"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "1,229.00",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "4.50",
							"fluctuationsRatio": "0.37",
							"openPrice": "1,219.50",
							"highPrice": "1,236.25",
							"lowPrice": "1,219.50"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "1,224.50",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "42.25",
							"fluctuationsRatio": "3.57",
							"openPrice": "1,183.50",
							"highPrice": "1,226.25",
							"lowPrice": "1,181.00"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "1,182.25",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-6.75",
							"fluctuationsRatio": "-0.57",
							"openPrice": "1,199.50",
							"highPrice": "1,199.75",
							"lowPrice": "1,183.50"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/agricultural/Scv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T04:11:29.576430+00:00",
					"historyRawSha256": "05ed057afe97db49818183f07ee743cc9dbb586ee62557a32380edf64669a817"
				},
				{
					"code": "Wcv1",
					"quote": {
						"categoryType": "agricultural",
						"stockExchangeType": {
							"code": "CBT",
							"zoneId": "CST6CDT",
							"nationType": "USA",
							"delayTime": 10,
							"startTime": "1700",
							"endTime": "1600",
							"closePriceSendTime": "1600",
							"nameKor": "시카고상품거래소",
							"nameEng": "Chicago Board of Trade",
							"nationName": "미국",
							"stockType": "worldstock",
							"nationCode": "USA",
							"name": "CHICAGO"
						},
						"reutersCode": "Wcv1",
						"symbolCode": "ZW",
						"name": "소맥",
						"fullName": "소맥",
						"nameEng": "Wheat (comp) cv1",
						"itemLogoUrl": null,
						"itemLogoPngUrl": null,
						"delayTime": null,
						"delayTimeName": null,
						"description": "시카고상품거래소(CBOT)에서 거래되는 소맥 선물의 최근월물 가격으로, 미국 농림부 장관이 지정한 No.1 ~ No. 2 등급의 밀이라고 불리우는 소맥 상품 (계약단위: 5,000 부셸) 주로 식용으로 쓰이며 그 외 바이오 연료의 원자재로 사용됨",
						"localTradedAt": "2026-11-20T16:00:00-06:00",
						"closePrice": "574.25",
						"fluctuations": "-4.00",
						"fluctuationsRatio": "-0.69",
						"fluctuationsType": {
							"code": "5",
							"text": "하락",
							"name": "FALLING"
						},
						"marketStatus": null,
						"priceDataType": "CLOSING_PRICE",
						"endUrl": "https://m.stock.naver.com/marketindex/agricultural/Wcv1",
						"chartIqEndUrl": "https://m.stock.naver.com/fchart/marketindex/agricultural/Wcv1",
						"unit": "USc/BSH",
						"degreeCount": null,
						"imageCharts": null,
						"imageChartUrlInfo": { "line": {
							"month": "https://financial-vn.pstatic.net/chart/mobile/world/area/month/Wcv1_end.png",
							"month3": "https://financial-vn.pstatic.net/chart/mobile/world/area/month3/Wcv1_end.png",
							"year": "https://financial-vn.pstatic.net/chart/mobile/world/area/year/Wcv1_end.png",
							"year3": "https://financial-vn.pstatic.net/chart/mobile/world/area/year3/Wcv1_end.png",
							"year5": "https://financial-vn.pstatic.net/chart/mobile/world/area/year5/Wcv1_end.png",
							"year10": "https://financial-vn.pstatic.net/chart/mobile/world/area/year10/Wcv1_end.png"
						} },
						"scriptChartTypes": null,
						"marketIndexTotalInfos": null,
						"statementSource": null,
						"nationType": null,
						"nationName": null,
						"nextReleaseKoreaDate": null,
						"calendars": null,
						"openPrice": "579.00",
						"highPrice": "581.25",
						"lowPrice": "570.50",
						"month": "26.12.",
						"newPcUrl": "https://stock.naver.com/marketindex/agricultural/Wcv1",
						"highPriceOf52Weeks": "795.00"
					},
					"quoteSource": "https://api.stock.naver.com/marketindex/agricultural",
					"quoteReceivedAt": "2026-11-23T04:10:53.196683+00:00",
					"quoteRawSha256": "bd479d7b5b6201dcdd5b44f97f80820dce02fa6ba2554aabb2c9291469c6b1a5",
					"history": [
						{
							"localTradedAt": "2026-11-20T16:00:00-06:00",
							"closePrice": "574.25",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-4.00",
							"fluctuationsRatio": "-0.69",
							"openPrice": "579.00",
							"highPrice": "581.25",
							"lowPrice": "570.50"
						},
						{
							"localTradedAt": "2026-11-19T16:00:00-06:00",
							"closePrice": "578.25",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "8.25",
							"fluctuationsRatio": "1.45",
							"openPrice": "571.50",
							"highPrice": "583.50",
							"lowPrice": "565.25"
						},
						{
							"localTradedAt": "2026-11-18T16:00:00-06:00",
							"closePrice": "570.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-25.25",
							"fluctuationsRatio": "-4.24",
							"openPrice": "595.25",
							"highPrice": "596.50",
							"lowPrice": "569.00"
						},
						{
							"localTradedAt": "2026-11-17T16:00:00-06:00",
							"closePrice": "595.25",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "8.25",
							"fluctuationsRatio": "1.41",
							"openPrice": "587.50",
							"highPrice": "600.25",
							"lowPrice": "585.00"
						},
						{
							"localTradedAt": "2026-11-16T16:00:00-06:00",
							"closePrice": "587.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-6.25",
							"fluctuationsRatio": "-1.05",
							"openPrice": "596.00",
							"highPrice": "596.25",
							"lowPrice": "585.25"
						},
						{
							"localTradedAt": "2026-11-13T16:00:00-06:00",
							"closePrice": "593.25",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "9.00",
							"fluctuationsRatio": "1.54",
							"openPrice": "582.75",
							"highPrice": "600.00",
							"lowPrice": "582.00"
						},
						{
							"localTradedAt": "2026-11-12T16:00:00-06:00",
							"closePrice": "584.25",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-15.25",
							"fluctuationsRatio": "-2.54",
							"openPrice": "600.00",
							"highPrice": "603.00",
							"lowPrice": "582.25"
						},
						{
							"localTradedAt": "2026-11-11T16:00:00-06:00",
							"closePrice": "599.50",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "6.75",
							"fluctuationsRatio": "1.14",
							"openPrice": "592.50",
							"highPrice": "603.75",
							"lowPrice": "589.50"
						},
						{
							"localTradedAt": "2026-11-10T16:00:00-06:00",
							"closePrice": "592.75",
							"fluctuationsType": {
								"code": "2",
								"text": "상승",
								"name": "RISING"
							},
							"fluctuations": "4.75",
							"fluctuationsRatio": "0.81",
							"openPrice": "587.50",
							"highPrice": "599.75",
							"lowPrice": "585.25"
						},
						{
							"localTradedAt": "2026-11-09T16:00:00-06:00",
							"closePrice": "588.00",
							"fluctuationsType": {
								"code": "5",
								"text": "하락",
								"name": "FALLING"
							},
							"fluctuations": "-3.25",
							"fluctuationsRatio": "-0.55",
							"openPrice": "591.00",
							"highPrice": "594.00",
							"lowPrice": "586.25"
						}
					],
					"historySource": "https://api.stock.naver.com/marketindex/agricultural/Wcv1/prices?page=1&pageSize=10",
					"historyReceivedAt": "2026-11-23T04:11:29.600749+00:00",
					"historyRawSha256": "ff18ab29232345156df9afd0724e4a2973eedd0192171c66b14647471e7ed7e1"
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-commodities/npay-commodities.ts
/** Decode verified grouping only. Retain raw supplied strings beside this decimal. */
function decimal(x) {
	if (typeof x !== "string" || x.length > 48 || !/^-?(?:0|[1-9]\d*|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d{1,8})?$/.test(x)) return null;
	const result = x.replaceAll(",", "");
	return Number.isFinite(Number(result)) ? result : null;
}
/** Bundled capture only: constructs no transport and performs no automatic updates. */
function readNpayCommodities(input = npay_commodity_capture_default) {
	const envelope = object(input), items = envelope?.schema === "stockpin.npay-commodity-capture.v1" && envelope.automaticRefresh === false && Array.isArray(envelope.items) ? envelope.items : [];
	return NPAY_COMMODITIES.map((spec) => {
		const href = `https://m.stock.naver.com/marketindex/${spec.category}/${spec.code}`;
		const view = {
			...spec,
			sourceUrl: href,
			quote: null,
			points: [],
			historyAsOf: null,
			historyReceivedAt: null,
			historySource: null
		};
		const candidates = items.filter((x) => object(x)?.code === spec.code);
		if (candidates.length !== 1) return view;
		const item = object(candidates[0]), q = object(item.quote), exchange = object(q?.stockExchangeType), fluctuation = object(q?.fluctuationsType);
		if (!q || q.reutersCode !== spec.code || q.categoryType !== spec.category || q.unit !== spec.unit || exchange?.code !== spec.exchange || q.endUrl !== href || typeof q.description !== "string" || !q.description.includes("선물") || !q.description.includes("최근월물")) return view;
		if (typeof q.month !== "string" || !/^\d{2}\.(?:0[1-9]|1[0-2])\.$/.test(q.month) || !stamp(q.localTradedAt) || !stamp(item.quoteReceivedAt) || Date.parse(q.localTradedAt) > Date.parse(item.quoteReceivedAt)) return view;
		if (item.quoteSource !== `https://api.stock.naver.com/marketindex/${spec.category}` || typeof item.quoteRawSha256 !== "string" || !/^[0-9a-f]{64}$/.test(item.quoteRawSha256)) return view;
		const price = decimal(q.closePrice), change = decimal(q.fluctuations), percent = decimal(q.fluctuationsRatio);
		if (price === null || change === null || percent === null) return view;
		const direction = fluctuation?.name === "RISING" && fluctuation.code === "2" ? "up" : fluctuation?.name === "FALLING" && fluctuation.code === "5" ? "down" : fluctuation?.name === "UNCHANGED" && fluctuation.code === "3" ? "flat" : null;
		if (!direction || direction === "up" && (change.startsWith("-") || percent.startsWith("-") || zero(change)) || direction === "down" && (!change.startsWith("-") || !percent.startsWith("-") || zero(change)) || direction === "flat" && (!zero(change) || !zero(percent))) return view;
		if (q.priceDataType !== "DELAYED_PRICE" && q.priceDataType !== "CLOSING_PRICE") return view;
		if (q.delayTime !== null && (typeof q.delayTime !== "number" || !Number.isInteger(q.delayTime) || q.delayTime < 0)) return view;
		view.quote = {
			price,
			rawPrice: q.closePrice,
			change,
			percent,
			direction,
			month: q.month,
			asOf: q.localTradedAt,
			receivedAt: item.quoteReceivedAt,
			exchange: {
				CMX: "COMEX",
				NYM: "NYMEX",
				IEU: "ICE 유럽",
				CBT: "CBOT"
			}[spec.exchange],
			priceType: q.priceDataType,
			delayMinutes: q.delayTime,
			rawSourceName: String(q.nameEng ?? q.name)
		};
		const historyUrl = `https://api.stock.naver.com/marketindex/${spec.category}/${spec.code}/prices?page=1&pageSize=10`;
		if (item.historySource !== historyUrl || typeof item.historyRawSha256 !== "string" || !/^[0-9a-f]{64}$/.test(item.historyRawSha256) || !stamp(item.historyReceivedAt) || !Array.isArray(item.history) || !item.history.length || item.history.length > 10) return view;
		const points = [];
		const dates = /* @__PURE__ */ new Set();
		for (const raw of item.history) {
			const p = object(raw);
			if (!p || !stamp(p.localTradedAt) || Date.parse(p.localTradedAt) > Date.parse(item.historyReceivedAt)) return view;
			const date = p.localTradedAt.slice(0, 10), value = p.closePrice === null ? null : decimal(p.closePrice);
			if (dates.has(date) || p.closePrice !== null && value === null) return view;
			dates.add(date);
			points.push({
				date,
				value
			});
		}
		points.sort((a, b) => a.date.localeCompare(b.date));
		view.points = points;
		view.historyAsOf = points.at(-1).date;
		view.historyReceivedAt = item.historyReceivedAt;
		view.historySource = historyUrl;
		return view;
	});
}
var NPAY_COMMODITIES, NPAY_COMMODITY_INTEREST_IDS, object, day, stamp, zero;
function init_npay_commodities() {
	return (init_npay_commodities = __esmMin((() => {
		init_npay_commodity_capture();
		NPAY_COMMODITIES = [
			{
				id: "commodity:gold-futures",
				code: "GCcv1",
				label: "금 선물",
				category: "metals",
				exchange: "CMX",
				unit: "USD/OZS"
			},
			{
				id: "commodity:silver-futures",
				code: "SIcv1",
				label: "은 선물",
				category: "metals",
				exchange: "CMX",
				unit: "USD/OZS"
			},
			{
				id: "commodity:wti-futures",
				code: "CLcv1",
				label: "WTI 선물",
				category: "energy",
				exchange: "NYM",
				unit: "USD/BBL"
			},
			{
				id: "commodity:brent-futures",
				code: "LCOcv1",
				label: "브렌트유",
				category: "energy",
				exchange: "IEU",
				unit: "USD/BBL"
			},
			{
				id: "commodity:natural-gas-futures",
				code: "NGcv1",
				label: "천연가스 선물",
				category: "energy",
				exchange: "NYM",
				unit: "USD/MMBTU"
			},
			{
				id: "commodity:copper-futures",
				code: "HGcv1",
				label: "구리 선물",
				category: "metals",
				exchange: "CMX",
				unit: "USD/LBS"
			},
			{
				id: "commodity:corn-futures",
				code: "Ccv1",
				label: "옥수수 선물",
				category: "agricultural",
				exchange: "CBT",
				unit: "USc/BSH"
			},
			{
				id: "commodity:soybean-futures",
				code: "Scv1",
				label: "대두 선물",
				category: "agricultural",
				exchange: "CBT",
				unit: "USc/BSH"
			},
			{
				id: "commodity:wheat-futures",
				code: "Wcv1",
				label: "소맥 선물",
				category: "agricultural",
				exchange: "CBT",
				unit: "USc/BSH"
			}
		];
		NPAY_COMMODITY_INTEREST_IDS = NPAY_COMMODITIES.map((x) => x.id);
		object = (x) => x !== null && typeof x === "object" && !Array.isArray(x) ? x : null;
		day = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString().slice(0, 10) === x;
		stamp = (x) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(x) && day(x.slice(0, 10)) && Number.isFinite(Date.parse(x));
		zero = (x) => /^-?0(?:\.0+)?$/.test(x);
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-disclosures/release.json
var release_default;
function init_release() {
	return (init_release = __esmMin((() => {
		release_default = {
			version: 2,
			dataset: "3075133",
			license: "KOGL-1",
			transport: "official-page-confirmation",
			start: "2026-11-01",
			end: "2026-11-08",
			correctionsVerified: false,
			reportingPeriodsVerified: false,
			totals: {
				"005930": 11,
				"005380": 2
			},
			records: [
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000440",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000410",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000193",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000100",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000098",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000093",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000022",
					"date": "2026-11-06"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261105000566",
					"date": "2026-11-05"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "최대주주등소유주식변동신고서",
					"receiptNo": "20261104800612",
					"date": "2026-11-04"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "자기주식처분결과보고서",
					"receiptNo": "20261104000325",
					"date": "2026-11-04"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261103000167",
					"date": "2026-11-03"
				},
				{
					"stockCode": "005380",
					"company": "현대자동차",
					"title": "기업설명회(IR)개최(안내공시)",
					"receiptNo": "20261104800225",
					"date": "2026-11-04"
				},
				{
					"stockCode": "005380",
					"company": "현대자동차",
					"title": "영업(잠정)실적(공정공시)",
					"receiptNo": "20261102800520",
					"date": "2026-11-02"
				}
			],
			confirmationBatchCompletedAt: "2026-11-07T21:31:16.029299+00:00",
			selectionComplete: false
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-disclosures/receipt-release.json
var receipt_release_default;
function init_receipt_release() {
	return (init_receipt_release = __esmMin((() => {
		receipt_release_default = {
			version: 1,
			selectionCount: 13,
			records: [
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000440",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.321Z",
					"bodySha256": "6d6fbb72ef78eb86d69af799b46e8697ce9d29a18bc399e25296d5af92b5e958"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000410",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.450Z",
					"bodySha256": "0119162826f3750cc1d7382c6c3a23fba432c5c74f02f1c28fa14f4b7e7d4fa6"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000193",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.561Z",
					"bodySha256": "c660779044217a4201ea133f68bbd9a4cb2007760c91722d496a52433f984574"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000100",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.683Z",
					"bodySha256": "c9f47d8718570eaae2342070d90205a34b372123482af1bf7ee7fa3daef64207"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000098",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.801Z",
					"bodySha256": "b89035c4ea649e0b83339b9478088b9f7aaf122491c40d79a7dfa52abec5d316"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000093",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:46.914Z",
					"bodySha256": "0a83892dff74e41d672a7ae688784d35844bc20c54d69e3f289125583e5dd950"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261106000022",
					"date": "2026-11-06",
					"receivedAt": "2026-11-29T07:43:47.177Z",
					"bodySha256": "c8ac54d8dc4c2302a45820709d1841a4853c8c78c7f34404910be95c58445aad"
				},
				{
					"stockCode": "005930",
					"company": "삼성전자",
					"title": "임원ㆍ주요주주특정증권등소유상황보고서",
					"receiptNo": "20261105000566",
					"date": "2026-11-05",
					"receivedAt": "2026-11-29T07:43:47.293Z",
					"bodySha256": "69c9aa066d4acb484912f69190d69c4da126ec222b78365101aa48eeac2824f2"
				},
				{
					"stockCode": "005380",
					"company": "현대자동차",
					"title": "기업설명회(IR)개최(안내공시)",
					"receiptNo": "20261104800225",
					"date": "2026-11-04",
					"receivedAt": "2026-11-29T07:43:47.393Z",
					"bodySha256": "7a66a3d4db61c75a6debea076b5a13da238e55c95a6c85ed79ea73d23061a68a"
				},
				{
					"stockCode": "005380",
					"company": "현대자동차",
					"title": "영업(잠정)실적(공정공시)",
					"receiptNo": "20261102800520",
					"date": "2026-11-02",
					"receivedAt": "2026-11-29T07:43:47.489Z",
					"bodySha256": "15737aa36b5606a08365b4a162034da36afd6b8b8cc2741387833978dcf0076c"
				}
			]
		};
	})))();
}
//#endregion
//#region ../public-local-current-refresh-v1/work/src/features/market/public-disclosures/receiptReader.ts
function fields(value, keys) {
	if (!value || typeof value !== "object" || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) throw Error("disclosure receipt object");
	const descriptors = Object.getOwnPropertyDescriptors(value), own = Reflect.ownKeys(descriptors);
	if (own.length !== keys.length || own.some((k) => typeof k !== "string" || !keys.includes(k)) || keys.some((k) => !descriptors[k] || !("value" in descriptors[k]))) throw Error("disclosure receipt fields");
	return value;
}
function records(value) {
	if (!Array.isArray(value) || value.length !== 10) throw Error("disclosure receipt count");
	const d = Object.getOwnPropertyDescriptors(value);
	if (Reflect.ownKeys(d).length !== 11 || Array.from({ length: 10 }, (_, i) => String(i)).some((k) => !d[k] || !("value" in d[k]))) throw Error("disclosure receipt dense array");
	return value;
}
/** Fail closed on any unknown identity/time/hash/field. Never promote the selection batch time. */
function decodeDisclosureReceipts(value) {
	const data = fields(value, [
		"version",
		"selectionCount",
		"records"
	]);
	if (data.version !== 1 || data.selectionCount !== 13 || selected.length !== 13 || pinned.length !== 10) throw Error("disclosure receipt scope");
	const seen = /* @__PURE__ */ new Set();
	const result = records(data.records).map((value, index) => {
		const row = fields(value, receiptKeys), anchor = pinned[index];
		if (receiptKeys.some((k) => row[k] !== anchor[k])) throw Error("disclosure receipt unverified");
		if (typeof row.receiptNo !== "string" || !/^\d{14}$/.test(row.receiptNo) || seen.has(row.receiptNo)) throw Error("disclosure receipt identity");
		seen.add(row.receiptNo);
		const source = selected.find((r) => r.receiptNo === row.receiptNo);
		if (!source || identityKeys.some((k) => row[k] !== source[k])) throw Error("disclosure receipt outside selection");
		if (typeof row.receivedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(row.receivedAt) || !Number.isFinite(Date.parse(row.receivedAt)) || new Date(row.receivedAt).toISOString() !== row.receivedAt) throw Error("disclosure receipt timestamp");
		if (typeof row.bodySha256 !== "string" || !/^[a-f0-9]{64}$/.test(row.bodySha256)) throw Error("disclosure receipt digest");
		return Object.freeze({
			...source,
			receivedAt: row.receivedAt,
			bodySha256: row.bodySha256
		});
	});
	return Object.freeze(result);
}
/** Same passive projection for the normal disclosure list and market receipt notice. */
function readDisclosureReceipts(value = receipt_release_default) {
	let valid = [];
	try {
		valid = decodeDisclosureReceipts(value);
	} catch {}
	const times = new Map(valid.map((r) => [r.receiptNo, r.receivedAt]));
	return Object.freeze(selected.map((row) => Object.freeze({
		...row,
		receivedAt: times.get(row.receiptNo) ?? null
	})));
}
var identityKeys, receiptKeys, selected, pinned;
function init_receiptReader() {
	return (init_receiptReader = __esmMin((() => {
		init_release();
		init_receipt_release();
		identityKeys = [
			"stockCode",
			"company",
			"title",
			"receiptNo",
			"date"
		];
		receiptKeys = [
			...identityKeys,
			"receivedAt",
			"bodySha256"
		];
		selected = Object.freeze(release_default.records.map((r) => Object.freeze({ ...r })));
		pinned = Object.freeze(receipt_release_default.records.map((r) => Object.freeze({ ...r })));
	})))();
}
//#endregion
export { observations$3 as A, curve_release_default as B, readChinaTreasury as C, init_reader$1 as D, JAPAN_TREASURY_INTEREST_IDS as E, observations$4 as F, TREASURY_CURVE_IDS as I, decodeTreasuryCurve as L, init_reader as M, readKoreaTreasury as N, readJapanTreasury as O, init_bok_ktb_capture as P, init_curve as R, init_chinabond_government as S, observations$2 as T, init_curve_release as V, opinet_dubai_capture_default as _, NPAY_COMMODITY_INTEREST_IDS as a, CHINA_TREASURY_DEFAULT_TENORS as b, DUBAI_SPOT_ID as c, init_opinet_dubai as d, readDubaiSpot as f, init_opinet_dubai_capture as g, wtiSnapshotComparison as h, release_default as i, KOREA_TREASURY_INTEREST_IDS as j, init_mof_jgb_capture as k, DUBAI_SPOT_SOURCE as l, readWtiSnapshot as m, readDisclosureReceipts as n, init_npay_commodities as o, init_wti_snapshot as p, init_release as r, readNpayCommodities as s, init_receiptReader as t, dubaiSpotComparison as u, init_personal_wti_observation as v, init_chinabond_government_capture as w, CHINA_TREASURY_INTEREST_IDS as x, personal_wti_observation_default as y, projectTreasuryCurve as z };
