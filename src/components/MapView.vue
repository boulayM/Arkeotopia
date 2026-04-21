<script setup>
import { ref, watch } from 'vue';
import MapMarker from './MapMarker.vue';
import PoiTooltip from './PoiTooltip.vue';

const props = defineProps({
  pois: {
    type: Array,
    required: true,
  },
});

const selectedPoi = ref(null);
const mapImage = './images/arkeotopia-map.svg';

watch(
  () => props.pois,
  (visiblePois) => {
    if (selectedPoi.value && !visiblePois.some((poi) => poi.id === selectedPoi.value.id)) {
      selectedPoi.value = null;
    }
  },
);
</script>

<template>
  <section class="min-w-0">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-moss">Carte</p>
        <h2 class="text-xl font-bold">Secteur archéologique</h2>
      </div>
      <p class="rounded bg-white px-3 py-2 text-sm font-semibold text-stone-700 shadow-sm">
        {{ pois.length }} PIC visibles
      </p>
    </div>

    <div class="relative overflow-hidden rounded border border-stone-300 bg-white shadow-soft" @click="selectedPoi = null">
      <img
        :src="mapImage"
        alt="Carte illustrée de secteur archéologique"
        class="aspect-[4/3] w-full select-none object-cover"
        draggable="false"
      />

      <MapMarker
        v-for="poi in pois"
        :key="poi.id"
        :poi="poi"
        :active="selectedPoi?.id === poi.id"
        @select="selectedPoi = $event"
      />

      <PoiTooltip v-if="selectedPoi" :poi="selectedPoi" @close="selectedPoi = null" />
    </div>
  </section>
</template>
