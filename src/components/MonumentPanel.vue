<script setup>
import MarkerFilter from './MarkerFilter.vue';
import MonumentCard from './MonumentCard.vue';
import ViewToggle from './ViewToggle.vue';

defineProps({
  monuments: {
    type: Array,
    required: true,
  },
  viewMode: {
    type: String,
    required: true,
  },
  showGreen: {
    type: Boolean,
    required: true,
  },
  showRed: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['change-view', 'toggle-green', 'toggle-red']);
</script>

<template>
  <section class="min-w-0">
    <div class="mb-4 flex flex-col gap-3 rounded border border-stone-200 bg-white p-4 shadow-sm">
      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-moss">Inventaire</p>
        <h1 class="mt-1 text-2xl font-bold leading-tight">Monuments et points d'intérêt culturels</h1>
      </div>

      <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ViewToggle :model-value="viewMode" @update:model-value="emit('change-view', $event)" />
        <MarkerFilter
          :show-green="showGreen"
          :show-red="showRed"
          @toggle-green="emit('toggle-green')"
          @toggle-red="emit('toggle-red')"
        />
      </div>
    </div>

    <div :class="viewMode === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2' : 'grid gap-3'">
      <MonumentCard
        v-for="monument in monuments"
        :key="monument.id"
        :monument="monument"
        :compact="viewMode === 'list'"
      />
    </div>
  </section>
</template>
