export function createTtlCache({ maxEntries = 200, ttlMs = 30_000 } = {}) {
	const map = new Map();

	function keyToStr(key) {
		return typeof key === "string" ? key : JSON.stringify(key);
	}

	function get(key) {
		const k = keyToStr(key);
		const e = map.get(k);
		if (!e) return null;
		if (Date.now() - e.t > ttlMs) {
			map.delete(k);
			return null;
		}
		return e.v;
	}

	function set(key, value) {
		const k = keyToStr(key);
		map.set(k, { v: value, t: Date.now() });

		if (map.size > maxEntries) {
			const firstKey = map.keys().next().value;
			map.delete(firstKey);
		}
	}

	return { get, set };
}
