<script setup>
import Chronometer from './components/Chronometer.vue';
import LapSummary from './components/LapSummary.vue';
import { ref } from 'vue';
const bestLap = ref(null)
function handleLapChange(_bestLap){
  bestLap.value = _bestLap
}
</script>
<template>
  <div class="min-w-screen min-h-screen bg-[#FBF6F2] flex flex-row gap-3 items-center">
    <Chronometer @lap-changed="handleLapChange"/>
    <LapSummary :best-lap="bestLap"/>
  </div>
</template>
