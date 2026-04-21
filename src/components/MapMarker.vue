<script setup>
defineProps({
  poi: {
    type: Object,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['select']);
</script>

<template>
  <button
    type="button"
    class="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white shadow-lg transition hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/80"
    :class="[
      poi.type === 'green' ? 'bg-emerald-600' : 'bg-red-600',
      active ? 'z-20 scale-125 ring-4 ring-white/80' : 'z-10',
    ]"
    :style="{ left: `${poi.x}%`, top: `${poi.y}%` }"
    :aria-label="poi.title"
    @click.stop="$emit('select', poi)"
  >
    <span class="size-2 rounded-full bg-white"></span>
  </button>
</template>
