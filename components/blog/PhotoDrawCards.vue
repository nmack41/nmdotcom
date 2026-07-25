<template>
  <div v-if="style">
    <div class="border border-gray-200 bg-gray-50 rounded-lg px-5 py-4 mb-6">
      <p class="text-xs uppercase tracking-wider text-gray-400 mb-2">
        Subject — what to shoot
      </p>
      <h2 class="text-xl font-semibold mb-2">{{ subject }}</h2>
      <p v-if="subjectPrompt" class="text-gray-600">{{ subjectPrompt }}</p>
    </div>

    <div class="border border-gray-200 bg-gray-50 rounded-lg px-5 py-4 mb-6">
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <p class="text-xs uppercase tracking-wider text-gray-400">
          Style — how to shoot
        </p>
        <span class="flex-1"></span>
        <span
          class="text-[11px] uppercase tracking-wide border border-gray-300 rounded-full px-2.5 py-0.5"
        >
          {{ style.cat }}
        </span>
        <span
          v-if="styleTier"
          class="text-[11px] uppercase tracking-wide bg-gray-200 rounded-full px-2.5 py-0.5"
        >
          Tier {{ style.tier }} · {{ styleTier.name }}
        </span>
      </div>
      <h2 class="text-xl font-semibold mb-2">{{ style.name }}</h2>
      <div
        class="overflow-hidden rounded-md mb-4"
        role="img"
        :aria-label="`Illustration of the ${style.name} photography technique`"
      >
        <div aria-hidden="true">
          <PhotoStyleArt :name="style.name" />
        </div>
      </div>
      <p
        class="font-mono text-xs bg-gray-800 text-gray-100 rounded-md px-3 py-2 mb-4"
      >
        {{ style.settings }}
      </p>
      <h3 class="text-sm font-semibold mb-1">Why it works</h3>
      <p class="text-gray-600 mb-4">{{ style.why }}</p>
      <h3 class="text-sm font-semibold mb-1">How to shoot it</h3>
      <p class="text-gray-600">{{ style.how }}</p>
    </div>
  </div>
</template>

<script setup>
import { STYLE_TIERS, STYLES, SUBJECT_PROMPTS } from "~/utils/photoDeck.mjs";

const props = defineProps({
  subject: { type: String, required: true },
  styleName: { type: String, required: true },
});

const style = computed(() => STYLES.find((s) => s.name === props.styleName) ?? null);
const subjectPrompt = computed(() => SUBJECT_PROMPTS[props.subject] ?? "");
const styleTier = computed(() =>
  style.value ? STYLE_TIERS.find((t) => t.id === style.value.tier) : null
);
</script>
