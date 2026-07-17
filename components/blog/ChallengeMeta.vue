<template>
  <div
    v-if="doc.challenge"
    class="flex flex-wrap items-center gap-3 border border-gray-200 bg-gray-50 rounded-lg px-4 py-3 text-sm mb-6"
  >
    <span>
      Challenge: <b>{{ doc.challenge.goal }}</b>
    </span>
    <span class="flex-1"></span>
    <span
      v-if="result"
      class="inline-block text-[11px] font-medium uppercase tracking-wide rounded-full px-2.5 py-0.5"
      :class="result.cls"
    >
      {{ result.label }}
    </span>
    <NuxtLink
      v-if="doc.challenge.parent"
      :to="doc.challenge.parent"
      class="text-blue-600 hover:underline text-xs"
    >
      Monthly challenge →
    </NuxtLink>
  </div>

  <div
    v-else-if="doc.draw"
    class="flex flex-wrap items-center gap-3 border border-gray-200 bg-gray-50 rounded-lg px-4 py-3 text-sm mb-6"
  >
    <span class="text-xs uppercase tracking-wide text-gray-400">
      {{ doc.draw.week }}
    </span>
    <span>
      <b>{{ doc.draw.subject }}</b> × <b>{{ doc.draw.style }}</b>
    </span>
    <span class="flex-1"></span>
    <NuxtLink to="/photo_challenge" class="text-blue-600 hover:underline text-xs">
      The deck →
    </NuxtLink>
  </div>
</template>

<script setup>
const props = defineProps({ doc: { type: Object, required: true } });

const RESULTS = {
  "in-progress": { label: "In progress", cls: "bg-sky-100 text-sky-800" },
  done: { label: "Done", cls: "bg-green-100 text-green-800" },
  partial: { label: "Partial", cls: "bg-amber-100 text-amber-800" },
  missed: { label: "Missed", cls: "bg-red-100 text-red-800" },
};

const result = computed(() => RESULTS[props.doc.challenge?.result] ?? null);
</script>
