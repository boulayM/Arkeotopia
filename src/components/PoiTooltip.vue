<script setup>
defineProps({
  poi: {
    type: Object,
    required: true,
  },
});

defineEmits(['close']);
</script>

<template>
  <aside
    class="absolute left-4 right-4 top-4 z-30 max-w-sm rounded border border-stone-200 bg-white p-3 shadow-soft sm:left-auto sm:right-5"
    role="dialog"
    aria-live="polite"
  >
    <div class="flex gap-3">
      <img :src="poi.image" :alt="poi.title" class="size-20 rounded bg-stone-100 object-cover" />
      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-3">
          <h2 class="text-base font-bold leading-snug">{{ poi.title }}</h2>
          <button
            type="button"
            class="grid size-8 shrink-0 place-items-center rounded text-stone-500 hover:bg-stone-100 hover:text-ink"
            aria-label="Fermer le tooltip"
            @click="$emit('close')"
          >
            x
          </button>
        </div>
        <p class="mt-1 text-sm leading-6 text-stone-700">{{ poi.text }}</p>
      </div>
    </div>
  </aside>
</template>
