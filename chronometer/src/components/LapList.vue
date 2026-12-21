<script setup>
import { formatLapTime } from '../utils/Chronometer';
const {laps} =  defineProps({
    laps : {
        type : [],
        required : true
    }
})
</script>
<template>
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
</template>