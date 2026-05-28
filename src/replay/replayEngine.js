import { clamp } from "./timeline.js";

export function createReplayEngine({ tickMs, onTick }) {
	let isPlaying = false;
	let speed = 1;
	let t = 0; // milliseconds offset from start
	let tMax = 0;

	let raf = 0;
	let last = 0;

	function setBounds({ maxMs }) {
		tMax = Math.max(0, Number(maxMs || 0));
		t = clamp(t, 0, tMax);
	}

	function setSpeed(v) {
		speed = Number(v || 1);
	}

	function play() {
		if (isPlaying) return;
		isPlaying = true;
		last = performance.now();
		loop();
	}

	function pause() {
		isPlaying = false;
		if (raf) cancelAnimationFrame(raf);
		raf = 0;
	}

	function seek(ms) {
		t = clamp(Number(ms || 0), 0, tMax);
		onTick({ t, isPlaying, speed });
	}

	function loop() {
		if (!isPlaying) return;
		raf = requestAnimationFrame(loop);
		const now = performance.now();
		const dt = now - last;
		last = now;

		// fixed-ish step (stable playback)
		const step = tickMs * speed;
		if (dt >= tickMs) {
			t = clamp(t + step, 0, tMax);
			onTick({ t, isPlaying, speed });
			if (t >= tMax) pause();
		}
	}

	function getState() {
		return { t, tMax, isPlaying, speed };
	}

	return {
		play, pause, seek, setSpeed, setBounds, getState
	};
}
