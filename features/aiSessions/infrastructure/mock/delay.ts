export function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

export function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shouldFail(probability: number) {
  return Math.random() < probability;
}
