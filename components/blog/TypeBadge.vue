<template>
  <span
    v-if="entry"
    class="inline-block text-[11px] font-medium uppercase tracking-wide rounded-full px-2.5 py-0.5 whitespace-nowrap"
    :class="entry.cls"
  >
    {{ entry.label }}
  </span>
</template>

<script setup>
const props = defineProps({ type: { type: String, default: "" } });

const MAP = {
  "monthly-challenge": { label: "Monthly", cls: "bg-amber-100 text-amber-800" },
  "weekly-challenge": { label: "Weekly", cls: "bg-sky-100 text-sky-800" },
  journal: { label: "Journal", cls: "bg-gray-100 text-gray-600" },
};

const entry = computed(() => MAP[props.type] ?? null);
</script>
