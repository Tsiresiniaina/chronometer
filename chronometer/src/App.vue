<script setup>
import Chronometer from "./components/Chronometer.vue";
import LapSummary from "./components/LapSummary.vue";
import { ref } from "vue";
const bestLap = ref(null);
const worstLap = ref(null);
const averageLap = ref(null);
function handleLapChange(_bestLap, _worstLap, _averageLap) {
  bestLap.value = _bestLap;
  worstLap.value = _worstLap;
  averageLap.value = _averageLap;
}
function handleResetTimer(){
  bestLap.value = null
  worstLap.value=null
  averageLap.value = null
}
</script>
<template>
  <div class="min-h-screen bg-app-background flex items-center px-4">
  <div
    class="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2"
  >
      <Chronometer @lap-changed="handleLapChange" @reset-timer="handleResetTimer"/>
      <LapSummary
        :best-lap="bestLap"
        :worst-lap="worstLap"
        :average-lap-time="averageLap"
      />
    </div>
  </div>
</template>
