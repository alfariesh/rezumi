/** One shared light/dark pair per city, even when multiple personas live there. */
export function cityMapName(point: { lat: number; lng: number }, scheme: "light" | "dark") {
	return `map-city-${point.lat}_${point.lng}-${scheme}`.replaceAll(".", "p") + ".webp";
}
