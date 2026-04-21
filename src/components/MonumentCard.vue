<script setup>
defineProps({
  monument: {
    type: Object,
    required: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
});
</script>

<template>
  <article class="overflow-hidden rounded border border-stone-200 bg-white shadow-sm">
    <div :class="compact ? 'flex gap-3 p-3' : 'p-3'">
      <img
        :src="monument.image"
        :alt="monument.name"
        class="rounded bg-stone-100 object-cover"
        :class="compact ? 'size-20 shrink-0' : 'mb-3 aspect-[4/3] w-full'"
      />
      <div class="min-w-0">
        <div class="mb-2 flex flex-wrap gap-2">
          <span class="rounded bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-700">{{ monument.period }}</span>
          <span class="rounded bg-clay/10 px-2 py-1 text-xs font-semibold text-clay">{{ monument.type }}</span>
        </div>
        <h3 class="text-base font-semibold leading-snug">{{ monument.name }}</h3>
        <p class="mt-1 text-sm font-medium text-stone-500">{{ monument.city }}</p>
        <p class="mt-2 text-sm leading-6 text-stone-700">{{ monument.description }}</p>
      </div>
    </div>
  </article>
</template>
