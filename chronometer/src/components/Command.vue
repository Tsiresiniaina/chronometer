<script setup>
import { Play, Pause, Flag, RotateCcw } from "lucide-vue-next";
const emit = defineEmits(['start','pause', 'add', 'reset'])
const {isRunning} = defineProps({
    isRunning : {
        type : Boolean, 
        required : true
    }
})
</script>
<template>
 <div class="grid sm:grid-cols-4 gap-3 grid-cols-2">
      <button
        @click="emit('start')"
        :disabled="isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer 
        bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40
         disabled:cursor-not-allowed transition-all"
      >
        <Play :size="22" />
        <span class="text-xs font-medium">Start</span>
      </button>

      <button
        @click="emit('pause')"
        :disabled="!isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover
          disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <Pause :size="22" />
        <span class="text-xs font-medium">Pause</span>
      </button>

      <button
        @click="emit('add')"
        :disabled="!isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <Flag :size="22" />
        <span class="text-xs font-medium">Lap</span>
      </button>

      <button
        @click="emit('reset')"
        :disabled="isRunning"
        class="flex flex-col items-center gap-2 p-3 rounded-xl cursor-pointer
         bg-primary text-app-background hover:bg-primary-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        <RotateCcw :size="22" />
        <span class="text-xs font-medium">Reset</span>
      </button>
    </div>
</template>