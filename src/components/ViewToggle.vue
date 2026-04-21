<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="inline-grid grid-cols-2 rounded border border-stone-300 bg-white p-1" aria-label="Mode d'affichage">
    <button
      type="button"
      class="rounded px-3 py-2 text-sm font-semibold transition"
      :class="modelValue === 'list' ? 'bg-ink text-white' : 'text-stone-700 hover:bg-stone-100'"
      @click="$emit('update:modelValue', 'list')"
    >
      Liste
    </button>
    <button
      type="button"
      class="rounded px-3 py-2 text-sm font-semibold transition"
      :class="modelValue === 'grid' ? 'bg-ink text-white' : 'text-stone-700 hover:bg-stone-100'"
      @click="$emit('update:modelValue', 'grid')"
    >
      Grille
    </button>
  </div>
</template>
