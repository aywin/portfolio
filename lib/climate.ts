/**
 * Population following a climate that moves north. Same equation and parameters as the FreeFEM project,
 * solved here with finite volumes on a 1 km grid: du/dt = D lap(u) + u g(u, y, t), no flux at the walls.
 */
export type Passage = "open" | "narrow" | "flared";
export type Growth = "logistic" | "allee";

export const WIDTH = 20, LENGTH = 130, YEARS = 30, BAND = 30, SPEED = 2.5, CAPACITY = 10;
const D = 10, OUTSIDE = 2, THRESHOLD = 0.25, ALPHA = 4 / (1 - THRESHOLD) ** 2;
const DT = 0.02, PER_YEAR = 50, PER_FRAME = 25;
export const FRAMES = (YEARS * PER_YEAR) / PER_FRAME; // two frames a year

export function habitat(passage: Passage) {
  const m = new Uint8Array(WIDTH * LENGTH);
  for (let y = 0; y < LENGTH; y++) {
    let half = WIDTH / 2;
    if (passage !== "open" && y >= 40 && y < 44) half = 1;
    if (passage === "flared" && y >= 44 && y < 64) half = 1 + (9 * (y - 43.5)) / 20;
    for (let x = 0; x < WIDTH; x++) if (Math.abs(x + 0.5 - WIDTH / 2) < half) m[y * WIDTH + x] = 1;
  }
  return m;
}

export function simulate(passage: Passage, growth: Growth) {
  const m = habitat(passage), W = WIDTH, N = W * LENGTH;
  let u = new Float64Array(N), next = new Float64Array(N);
  for (let i = 0; i < N; i++) if (m[i]) u[i] = growth === "allee" ? (i < BAND * W ? CAPACITY : 0) : 2 * CAPACITY;

  const step = (t: number) => {
    for (let y = 0; y < LENGTH; y++) {
      const inside = y + 0.5 >= SPEED * t && y + 0.5 <= BAND + SPEED * t;
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (!m[i]) continue;
        const c = u[i], s = c / CAPACITY;
        let flow = 0;
        if (x > 0 && m[i - 1]) flow += u[i - 1] - c;
        if (x < W - 1 && m[i + 1]) flow += u[i + 1] - c;
        if (y > 0 && m[i - W]) flow += u[i - W] - c;
        if (y < LENGTH - 1 && m[i + W]) flow += u[i + W] - c;
        const g = (growth === "allee" ? ALPHA * (1 - s) * (s - THRESHOLD) : 1 - s) - (inside ? 0 : OUTSIDE);
        next[i] = Math.max(0, c + DT * (D * flow + c * g));
      }
    }
    [u, next] = [next, u];
  };

  for (let k = 0; k < 5 * PER_YEAR; k++) step(0); // five years at rest before the climate moves
  const maps: Float32Array[] = [], population: number[] = [];
  for (let k = 0; k <= YEARS * PER_YEAR; k++) {
    if (k % PER_FRAME === 0) {
      maps.push(Float32Array.from(u));
      population.push(Math.round(u.reduce((a, b) => a + b, 0)));
    }
    step(k * DT);
  }
  return { maps, population };
}
