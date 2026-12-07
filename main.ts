import { mkdirSync, writeFileSync } from "node:fs";

// One line promoting Indonesia to the world: a concrete morning a reader
// can picture, taste and hear, ending on the booking urge.
const LINE =
  "Sunrise over Mount Bromo's sea of mist, nasi goreng from a Yogyakarta street cart as gamelan drifts by, then turtles gliding past you in Raja Ampat — Indonesia isn't a holiday, it's the trip you'll measure every other trip against. Book the flight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
