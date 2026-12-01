export function addLap(time, previousLapTime, laps) {
  const lapTime = time - previousLapTime;
  const objectLap = {
    lapGrade: laps.length + 1,
    lapTime: lapTime,
    totalTime: time,
  };
  laps.push(objectLap);
  previousLapTime = time;
  return {laps, previousLapTime}
}