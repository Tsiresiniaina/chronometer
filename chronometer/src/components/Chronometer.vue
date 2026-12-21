<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Play, Pause, Flag, RotateCcw } from "lucide-vue-next";
import { formatLapTime } from "../utils/Chronometer";
const emit = defineEmits(["lapChanged", "resetTimer"]);
import Command from "./Command.vue";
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
    <!-- <div class="grid sm:grid-cols-4 gap-3 grid-cols-2">
      <button
        @click="startTimer"
        :disabled="isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer 
        bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40
         disabled:cursor-not-allowed transition-all"
      >
        <Play :size="22" />
        <span class="text-xs font-medium">Start</span>
      </button>

      <button
        @click="pauseTimer"
        :disabled="!isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover
          disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <Pause :size="22" />
        <span class="text-xs font-medium">Pause</span>
      </button>

      <button
        @click="addLap"
        :disabled="!isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <Flag :size="22" />
        <span class="text-xs font-medium">Lap</span>
      </button>

      <button
        @click="resetTimer"
        :disabled="!isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <RotateCcw :size="22" />
        <span class="text-xs font-medium">Reset</span>
      </button>
    </div> -->
    <Command
      :is-running="isRunning"
      @start="startTimer"
      @add="addLap"
      @pause="pauseTimer"
      @reset="resetTimer"
    />
    <!-- LISTE DES TOURS -->
    <div
      v-if="laps.length"
      class="bg-surface rounded-2xl border border-white/5 overflow-hidden"
    >
      <!-- HEADER DE LA LISTE -->
      <div
        class="flex items-center justify-between p-4 border-b border-white/5"
      >
        <div class="flex items-center gap-3">
          <div>
            <h3 class="text-primary font-semibold text-sm">
              Historique des tours
            </h3>
            <p v-if="laps.length == 1" class="text-text-muted text-xs">
              {{ laps.length }} tour enregistré
            </p>
            <p v-else class="text-text-muted text-xs">
              {{ laps.length }} tours enregistrés
            </p>
          </div>
        </div>
      </div>

      <!-- TABLEAU -->
      <div
        class="max-h-65 overflow-y-auto scroll-smooth scrollbar-thin scrollbar-thumb-[#D8BD9E]"
      >
        <table class="w-full text-sm text-left">
          <thead
            class="sticky top-0 z-20 bg-surface text-text-muted text-[11px] uppercase tracking-wider"
          >
            <tr>
              <th class="px-4 py-3 font-medium">
                {{ laps.length == 1 ? "TOUR" : "TOURS" }}
              </th>
              <th class="px-4 py-3 font-medium text-center">Temps du tour</th>
              <th class="px-4 py-3 font-medium text-right">Temps total</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="lap in [...laps].reverse()"
              :key="lap.lapGrade"
              class="group/ligne border-t border-white/5 hover:bg-primary-hover transition-colors cursor-pointer"
            >
              <td class="px-4 py-3">
                <span
                  class="w-7 h-7 inline-flex items-center justify-center rounded-lg text-primary group-hover/ligne:text-app-background text-xs"
                >
                  {{ lap.lapGrade }}
                </span>
              </td>

              <td
                class="px-4 py-3 text-center font-mono text-primary group-hover/ligne:text-app-background tabular-nums"
              >
                {{ formatLapTime(lap.lapTime) }}
              </td>
              <td
                class="px-4 py-3 text-right font-mono text-primary group-hover/ligne:text-app-background tabular-nums"
              >
                {{ formatLapTime(lap.totalTime) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- ÉTAT VIDE -->
    <div
      v-else
      class="flex flex-col items-center justify-center py-5 text-text-muted"
    >
      <p class="text-sm">Aucun tour enregistré</p>
      <p class="text-xs mt-1">Appuie sur Lap pour enregistrer un tour</p>
    </div>
  </div>
</template>
