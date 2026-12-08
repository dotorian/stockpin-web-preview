import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/referenceChartAnnotations.ts
/** Request focus only for a control removed or disabled by the next annotation state. */
function referenceDrawingNeedsFocusReturn(control, next) {
	return !next.armed && (control === "height" || (control === "undo" || control === "clear") && (next.count === 0 || next.error !== null));
}
/** User annotations only. No source point edits, financial commands or persistence. */
function createReferenceAnnotations(port, onChange) {
	let armed = false, disposed = false, error = null;
	const lines = [];
	const snapshot = () => ({
		armed,
		count: lines.length,
		error
	});
	const emit = () => {
		if (!disposed) try {
			onChange(snapshot());
		} catch {}
	};
	const fail = () => {
		armed = false;
		error = "기준선 표시를 확인하지 못했습니다. 상세를 닫고 다시 여세요.";
		emit();
		return false;
	};
	return {
		snapshot,
		setArmed(value) {
			if (disposed || error || value && lines.length >= 20) return false;
			armed = value;
			emit();
			return true;
		},
		addAt(y) {
			if (disposed || error || !armed || lines.length >= 20 || !Number.isFinite(y) || y < 0) return false;
			try {
				const price = port.priceAt(y);
				if (price === null || !Number.isFinite(price)) return false;
				const line = port.create(price);
				lines.push(line);
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		undo() {
			if (disposed || error || !lines.length) return false;
			try {
				port.remove(lines[lines.length - 1]);
				lines.pop();
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		clear() {
			if (disposed || error) return false;
			try {
				while (lines.length) {
					port.remove(lines[lines.length - 1]);
					lines.pop();
				}
				armed = false;
				emit();
				return true;
			} catch {
				return fail();
			}
		},
		dispose() {
			disposed = true;
			armed = false;
			lines.length = 0;
		}
	};
}
function init_referenceChartAnnotations() {
	return (init_referenceChartAnnotations = __esmMin((() => {})))();
}
//#endregion
//#region ../../../../50-v7-integration-20261207/web-source/src/features/market/public-reference/reference-line-chart.css
function init_reference_line_chart() {
	return (init_reference_line_chart = __esmMin((() => {
		{
			const l = document.createElement("link");
			l.rel = "stylesheet";
			l.href = "css-source/src/features/market/public-reference/reference-line-chart.css?v=adf5a139771ed014456af9cfa9726e921949eb28413884a21e95fc18a4d78b11";
			document.head.appendChild(l);
		}
	})))();
}
//#endregion
export { referenceDrawingNeedsFocusReturn as i, createReferenceAnnotations as n, init_referenceChartAnnotations as r, init_reference_line_chart as t };
