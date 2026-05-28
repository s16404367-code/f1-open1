import { createEmitter } from "../ui/dom.js";

export function createStore({ config }) {
	const emitter = createEmitter();

	const state = {
		config,
		mode: "live", // "live" | "history"
		live: {
			selectedSession: null,
			isRunning: false,
			lastUpdateIso: null
		},
		history: {
			selectedSession: null,
			isRunning: false
		},
		data: {
			meetings: [],
			sessions: [],
			drivers: [],
			intervals: [],
			laps: [],
			stints: [],
			weather: [],
			raceControl: [],
			teamRadio: [],
			location: [],

			// derived
			driverIndex: new Map(),
			driverTiming: new Map()
		},
		ui: {
			selectedDriverNumber: null,
			trackSvgUrl: null
		},
		replay: {
			engine: null
		},
		net: {
			lastError: null
		}
	};

	function set(partial) {
		Object.assign(state, partial);
		emitter.emit("state");
	}

	function patch(path, value) {
		let obj = state;
		for (let i = 0; i < path.length - 1; i++) obj = obj[path[i]];
		obj[path[path.length - 1]] = value;
		emitter.emit("state");
	}

	return { state, set, patch, on: emitter.on };
}
