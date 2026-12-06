<template>
  <div class="p-6 md:p-10 max-w-5xl mx-auto">
    <div class="border-b border-gray-200 pb-8 mb-10">
      <h1 class="font-bold text-4xl mb-4">{{ HERO.title }}</h1>
      <p class="text-gray-700 leading-relaxed">{{ HERO.summary }}</p>
      <p class="mt-3 text-sm italic text-gray-500">{{ HERO.status }}</p>
    </div>

    <section class="mb-10">
      <h2 class="section-heading">How it connects</h2>
      <ol class="list-decimal list-inside mt-4 space-y-1 text-gray-700">
        <li v-for="step in CONNECT" :key="step">{{ step }}</li>
      </ol>
    </section>

    <section v-for="section in SECTIONS" :key="section.id" class="mb-10">
      <h2 class="section-heading">{{ section.heading }}</h2>
      <p class="mt-4 text-gray-700">{{ section.lede }}</p>
      <ul class="mt-4 space-y-3 text-gray-700">
        <li v-for="f in section.features" :key="f.title">
          <span class="font-semibold">{{ f.title }}.</span> {{ f.body }}
        </li>
      </ul>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
        <figure
          v-for="s in section.shots.filter((x) => x.kind === 'phone')"
          :key="s.src"
        >
          <a :href="s.src"
            ><img
            :src="s.src"
            :alt="s.alt"
            width="540"
            height="1200"
            loading="lazy"
            class="w-full h-auto"
          /></a>
          <figcaption class="mt-1 text-sm text-gray-500">{{ s.caption }}</figcaption>
        </figure>
      </div>
      <div class="space-y-6 mt-6">
        <figure
          v-for="s in section.shots.filter((x) => x.kind === 'desktop')"
          :key="s.src"
        >
          <a :href="s.src"
            ><img
              :src="s.src"
              :alt="s.alt"
              width="1440"
              height="900"
              loading="lazy"
              class="w-full h-auto border border-gray-200"
          /></a>
          <figcaption class="mt-1 text-sm text-gray-500">{{ s.caption }}</figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup>
import { HERO, CONNECT, SECTIONS } from "~/utils/trainingAppPage.mjs";

useHead({
  title: "Training App",
  meta: [{ name: "description", content: HERO.summary }],
});
</script>

<style scoped>
.section-heading {
  @apply text-2xl font-bold text-gray-900 pb-2 border-b border-gray-200;
}
</style>
