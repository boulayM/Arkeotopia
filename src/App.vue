<script setup>
import { computed, ref } from 'vue';
import AppFooter from './components/AppFooter.vue';
import AppHeader from './components/AppHeader.vue';
import MapView from './components/MapView.vue';
import MonumentPanel from './components/MonumentPanel.vue';
import { monuments } from './data/monuments';
import { createRandomPois } from './data/pois';

const viewMode = ref('list');
const showGreen = ref(true);
const showRed = ref(true);
const pois = ref(createRandomPois(20));

const filteredPois = computed(() =>
  pois.value.filter((poi) => (poi.type === 'green' ? showGreen.value : showRed.value)),
);
</script>

<template>
  <div class="min-h-screen bg-parchment text-ink">
    <AppHeader />

    <main class="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[0.9fr_1.4fr] lg:px-8">
      <MonumentPanel
        :monuments="monuments"
        :view-mode="viewMode"
        :show-green="showGreen"
        :show-red="showRed"
        @change-view="viewMode = $event"
        @toggle-green="showGreen = !showGreen"
        @toggle-red="showRed = !showRed"
      />

      <MapView :pois="filteredPois" />
    </main>

    <AppFooter />
  </div>
</template>
