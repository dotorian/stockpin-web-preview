import { n as __esmMin } from "./rolldown-runtime-CnFjIZqj.js";
//#region ../immediate-web-fixes-goal-v1/source/src/domain/publicAssetPath.ts
/** Keep native/local logo URLs intact; bind deployed preview assets to its existing prefix. */
function publicAssetPath(path, documentURL = typeof document === "undefined" ? "" : document.URL) {
	if (!path.startsWith("/logos/")) return path;
	try {
		if (new URL(documentURL).pathname.startsWith("/local/app/")) return "/local/app" + path;
	} catch {}
	return path;
}
function init_publicAssetPath() {
	return (init_publicAssetPath = __esmMin((() => {})))();
}
//#endregion
export { publicAssetPath as n, init_publicAssetPath as t };
