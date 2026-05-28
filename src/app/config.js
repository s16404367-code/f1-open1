export const CONFIG = {
	appName: "F1 Telemetry Dashboard",
	openf1BaseUrl: "https://api.openf1.org/v1",

	// Polling (live)
	live: {
		// OpenF1 can be bursty; keep moderate to avoid rate limiting.
		pollMs: {
			sessions: 10_000,
			location: 1_000,
			intervals: 1_000,
			laps: 2_000,
			stints: 5_000,
			weather: 5_000,
			raceControl: 2_000,
			teamRadio: 3_000
		},
		locationWindowSeconds: 20 // request recent location samples for smooth map
	},

	// Replay
	replay: {
		defaultSpeed: 1,
		speeds: [0.25, 0.5, 1, 2, 4, 8],
		// location samples are often 1Hz; choose a stable tick
		tickMs: 250
	},

	// Track SVG mapping strategy
	tracks: {
		"monaco": "./assets/tracks/monaco.svg",
		"monte carlo": "./assets/tracks/monaco.svg",
		"monza": "./assets/tracks/monza.svg",
		"italy": "./assets/tracks/monza.svg",
		"italian": "./assets/tracks/monza.svg"
	},

	teamColors: {
		"Ferrari": "#dc0000",
		"Red Bull Racing": "#0600ef",
		"Mercedes": "#00d2be",
		"McLaren": "#ff8700",
		"Aston Martin": "#006f62",
		"Alpine": "#0090ff",
		"Williams": "#005aff",
		"Kick Sauber": "#00ff87",
		"RB": "#2b4562",
		"Haas F1 Team": "#b6babd"
	}
};
