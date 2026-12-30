// What was on screen when you left a blog page, so the home grain can start from it.
let points: Float32Array | null = null;
let at = 0;

export function leave(next: Float32Array) {
  points = next;
  at = performance.now();
}

export function arrive(): Float32Array | undefined {
  return points && points.length && performance.now() - at < 4000 ? points : undefined;
}
