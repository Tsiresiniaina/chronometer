export function formatLapTime(lapTime) {
  let stringTime = "";
  const seconde = Math.floor((lapTime / 1000) % 60);
  const minutes = Math.floor((lapTime / 60000) % 60);
  const hours = Math.floor((lapTime / 3600000) % 60);
  const ms = Math.floor((lapTime % 1000) / 10);
  stringTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconde).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;
  return stringTime;
}

