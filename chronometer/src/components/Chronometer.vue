<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Play, Pause, Flag, RotateCcw } from "lucide-vue-next";
import { formatLapTime } from "../utils/Chronometer";
const emit = defineEmits(["lapChanged", "resetTimer"]);
import Command from "./Command.vue";
import LapList from "./LapList.vue";
const time = ref(0);
const isRunning = ref(false);
const intervalId = ref(null);
//LOCAL STORAGE
const LAP_STORAGE_KEY = "chronometer-lap";
// GESTION DES TOURS
const laps = ref([]);
//RECAPITULATION DES TOURS
const bestLap = ref(null);
const worstLap = ref(null);
const averageLap = ref(null);
watch(laps.value, () => {
  if (laps.value.length === 0) {
    return;
  }
  bestLap.value = Math.min(...laps.value.map((lap) => lap.lapTime));
  worstLap.value = Math.max(...laps.value.map((lap) => lap.lapTime));
  const totalLapTime = laps.value.reduce((total, lap) => {
    return total + lap.lapTime;
  }, 0);
  averageLap.value = totalLapTime / laps.value.length;
  emit(
    "lapChanged",
    formatLapTime(bestLap.value),
    formatLapTime(worstLap.value),
    formatLapTime(averageLap.value),
  );
});
let previousLapTime = 0;
let startedAt = 0;
function handleKeyDown(event) {
  if (event.repeat) {
    return;
  }
  if (event.code === "Space") {
    console.log("KEY EVENT HANDLED");
    event.preventDefault();
    if (isRunning.value) {
      pauseTimer();
    } else {
      startTimer();
    }
  }
  if (event.code === "KeyL") {
    event.preventDefault();
    if (isRunning.value) {
      addLap();
    }
  }
  if (event.code === "KeyR") {
    event.preventDefault();
    if (!isRunning.value) {
      resetTimer();
    }
  }
}
function addLap() {
  const lapTime = time.value - previousLapTime;
  const objectLap = {
    lapGrade: laps.value.length + 1,
    lapTime: lapTime,
    totalTime: time.value,
  };
  laps.value.push(objectLap);
  previousLapTime = time.value;
}
function startTimer() {
  if (isRunning.value) {
    return;
  }
  isRunning.value = true;
  //Permet de reprendre là où était réellement après une pause
  startedAt = performance.now() - time.value;
  intervalId.value = setInterval(() => {
    time.value = performance.now() - startedAt;
  }, 10);
}
function pauseTimer() {
  if (!isRunning.value) {
    return;
  }
  clearInterval(intervalId.value);
  intervalId.value = null;
  isRunning.value = false;
}
function resetTimer() {
  time.value = 0;
  laps.value = [];
  pauseTimer();
  previousLapTime = 0;
  emit("resetTimer");
}
const ms = computed(() => {
  return Math.floor((time.value % 1000) / 10);
});
const seconde = computed(() => {
  return Math.floor((time.value / 1000) % 60);
});
const minutes = computed(() => {
  return Math.floor((time.value / 60000) % 60);
});
const hours = computed(() => {
  return Math.floor((time.value / 3600000) % 60);
});
onMounted(() => {
  window.addEventListener("keydown", handleKeyDown);
  const savedLaps = localStorage.getItem(LAP_STORAGE_KEY);
  if (savedLaps) {
    laps.value = JSON.parse(savedLaps);
  }
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeyDown);
  clearInterval(intervalId.value);
});
</script>
<template>
  <div
    class="w-full max-w-xl bg-card-background rounded-2xl p-5 sm:p-6 max-md:w-full shadow-2xl border border-white/10 flex flex-col gap-6"
  >
    <!-- AFFICHAGE DU TEMPS -->
    <div
      class="bg-section-background rounded-2xl p-5 sm:p-7 border border-white/5"
    >
      <p class="text-center text- text-xs tracking-[0.2em] mb-4">
        TEMPS ÉCOULÉ
      </p>
      <div
        class="flex items-center justify-center font-mono font-bold text-3xl md:text-5xl text-text-black tracking-tight tabular-nums whitespace-nowrap"
      >
        <span>{{ String(hours).padStart(2, "0") }}</span>
        <span class="text-text-muted mx-1">:</span>
        <span>{{ String(minutes).padStart(2, "0") }}</span>
        <span class="text-text-muted mx-1">:</span>
        <span>{{ String(seconde).padStart(2, "0") }}</span>
        <span class="text-primary mx-1">.</span>
        <span class="text-primary">{{ String(ms).padStart(2, "0") }}</span>
      </div>
      <div class="flex justify-center mt-5">
        <span
          class="text-xs text-primary bg-badge-background px-3 py-1 rounded-full"
        >
          {{ isRunning ? "Chronomètre en cours" : "En attente" }}
        </span>
      </div>
    </div>

    <!-- COMMANDES -->
    <Command
      :is-running="isRunning"
      @start="startTimer"
      @add="addLap"
      @pause="pauseTimer"
      @reset="resetTimer"
    />
    <!-- LISTE DES TOURS -->
     <LapList :laps="laps"/>
  </div>
</template>
