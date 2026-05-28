import { h } from "./dom.js";
import { createLiveController } from "./timingTower.js";
import { createTrackMap } from "./trackMap.js";
import { createDriverFocus } from "./driverFocus.js";
import { createWeatherPanel } from "./weather.js";
import { createRaceControlPanel } from "./raceControl.js";
import { createTeamRadioPanel } from "./teamRadio.js";
import { createHistoryController } from "../ui/timingTower.js";
import { toast } from "./toast.js";
import { createOpenF1Client } from "../api/openf1.js";
import { computeTrackSvgUrl } from "./trackMap.js";
import { safeArr } from "./dom.js";

let mounted = { view: null };

export function createAppShell() {
	const header = h("header", { class: "topbar" }, [
		h("div", { class: "brand" }, [
			h("div", { class: "logo" }),
			h("div", { class: "brandText" }, [
				h("div", { class: "brandTitle", text: "F1 Telemetry" }),
				h("div", { class: "brandSub", text: "OpenF1 • Static" })
			])
		]),
		h("nav", { class: "nav" }, [
			h("a", { class: "navLink", href: "#/live", text: "Live" }),
			h("a", { class: "navLink", href: "#/history", text: "Historical Replay" })
		])
	]);

	const main = h("main", { class: "main" });
	const toastRoot = h("div", { class: "toastRoot" });

	const el = h("div", { class: "app" }, [header, main, toastRoot]);
	return { el, main, toastRoot };
}

function clearMain(shell) {
	while (shell.main.firstChild) shell.main.removeChild(shell.main.firstChild);
}

export function mountLive({ store, shell }) {
	if (mounted.view === "live") return;
	mounted.view = "live";
	clearMain(shell);

	const client = createOpenF1Client({ baseUrl: store.state.config.openf1BaseUrl });

	const liveCtrl = createLiveController({ store, client });
	const map = createTrackMap({ store });
	const focus = createDriverFocus({ store });
	const weather = createWeatherPanel({ store });
	const rc = createRaceControlPanel({ store });
	const radio = createTeamRadioPanel({ store });

	const left = h("section", { class: "panel panel-left" }, [
		liveCtrl.el,
		h("div", { class: "stack" }, [weather.el, rc.el, radio.el])
	]);

	const center = h("section", { class: "panel panel-center" }, [
		map.el
	]);

	const right = h("section", { class: "panel panel-right" }, [
		focus.el
	]);

	const grid = h("div", { class: "grid" }, [left, center, right]);
	shell.main.appendChild(grid);

	liveCtrl.start().catch(err => {
		console.error(err);
		toast("Live mode failed to start. Check OpenF1 availability.", { type: "error" });
	});

	store.on("state", () => {
		store.patch(["ui", "trackSvgUrl"], computeTrackSvgUrl(store.state));
	});
	store.patch(["ui", "trackSvgUrl"], computeTrackSvgUrl(store.state));
}

export function mountHistory({ store, shell }) {
	if (mounted.view === "history") return;
	mounted.view = "history";
	clearMain(shell);

	const client = createOpenF1Client({ baseUrl: store.state.config.openf1BaseUrl });

	const histCtrl = createHistoryController({ store, client });
	const map = createTrackMap({ store });
	const focus = createDriverFocus({ store });
	const weather = createWeatherPanel({ store });
	const rc = createRaceControlPanel({ store });
	const radio = createTeamRadioPanel({ store });

	const left = h("section", { class: "panel panel-left" }, [
		histCtrl.el,
		h("div", { class: "stack" }, [weather.el, rc.el, radio.el])
	]);

	const center = h("section", { class: "panel panel-center" }, [
		map.el
	]);

	const right = h("section", { class: "panel panel-right" }, [
		focus.el
	]);

	const grid = h("div", { class: "grid" }, [left, center, right]);
	shell.main.appendChild(grid);

	histCtrl.start().catch(err => {
		console.error(err);
		toast("History mode failed to start. Try another session.", { type: "error" });
	});

	store.patch(["live", "isRunning"], false);

	store.on("state", () => {
		store.patch(["ui", "trackSvgUrl"], computeTrackSvgUrl(store.state));
	});
	store.patch(["ui", "trackSvgUrl"], computeTrackSvgUrl(store.state));

	store.patch(["data", "weather"], safeArr(store.state.data.weather));
}
