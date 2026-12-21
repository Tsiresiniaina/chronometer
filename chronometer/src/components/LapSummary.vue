<script setup>
const props = defineProps({
  bestLap : {
    type :  String,
    required : true
  },
  worstLap : {
    type :  String,
    required : true
  },
  averageLapTime : {
    type : String,
    required : true
  }
})
</script>
<template>
  <div
    class="bg-card-background w-fit h-fit max-sm:w-full rounded-2xl p-5 sm:p-6 max-w-xl
     shadow-2xl border border-white/10"
  >  
    <div class="flex flex-col gap-4">
      <div class="w-full flex flex-row items-center justify-between gap-2">
        <p class="text-start text-gray-500 text-xs tracking-[0.2em] mb-4">
          MEILLEUR TEMPS :
        </p>
        <p class="text-start text-xs mb-4 font-mono font-bold sm:text-md text-[#AF7748]">
          {{bestLap ? bestLap : '-- : -- : --'}}
        </p>
      </div>
      <div class="w-full flex flex-row items-center justify-between gap-2">
        <p class="text-start text-text-muted text-xs tracking-[0.2em] mb-4">
          TOUR LE PLUS LONG :
        </p>
        <p class="text-start text-xs mb-4 font-mono font-bold sm:text-md text-primary">
          {{worstLap ? worstLap : '-- : -- : --'}}
        </p>
      </div>
      <div class="w-full flex flex-row items-center justify-between gap-2">
        <p class="text-start text-gray-500 text-xs tracking-[0.2em] mb-4">
          TEMPS MOYEN :
        </p>
        <p class="text-start text-xs mb-4 font-mono font-bold sm:text-md text-primary">
         {{averageLapTime ? averageLapTime : '-- : -- : --'}}
        </p>
      </div>
    </div>
  </div>
</template>
