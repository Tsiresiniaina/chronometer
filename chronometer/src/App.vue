<script setup>
import Chronometer from './components/Chronometer.vue';
import LapSummary from './components/LapSummary.vue';
import { ref } from 'vue';
const bestLap = ref(null)
const worstLap = ref(null)
const averageLap = ref(null)
function handleLapChange(_bestLap,_worstLap,_averageLap){
  bestLap.value = _bestLap
  worstLap.value = _worstLap
  averageLap.value = _averageLap
}
</script>
<template>
  <div class="min-w-screen min-h-screen bg-[#FBF6F2] flex flex-row max-md:flex-col gap-3 items-center">
    <Chronometer @lap-changed="handleLapChange"/>
    <LapSummary :best-lap="bestLap" :wrost-lap="worstLap" :average-lap-time="averageLap"/>
  </div>
</template>
