<script setup>
defineProps({
  showGreen: {
    type: Boolean,
    required: true,
  },
  showRed: {
    type: Boolean,
    required: true,
  },
});

defineEmits(['toggle-green', 'toggle-red']);
</script>

<template>
  <div class="grid gap-2 sm:grid-cols-2">
    <button
      type="button"
      class="flex items-center justify-center gap-2 rounded border px-3 py-2 text-sm font-semibold transition"
      :class="showGreen ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-stone-300 bg-white text-stone-500'"
      @click="$emit('toggle-green')"
    >
      <span class="size-3 rounded-full bg-emerald-600"></span>
      PIC verts
    </button>
    <button
      type="button"
      class="flex items-center justify-center gap-2 rounded border px-3 py-2 text-sm font-semibold transition"
      :class="showRed ? 'border-red-600 bg-red-50 text-red-800' : 'border-stone-300 bg-white text-stone-500'"
      @click="$emit('toggle-red')"
    >
      <span class="size-3 rounded-full bg-red-600"></span>
      PIC rouges
    </button>
  </div>
</template>
