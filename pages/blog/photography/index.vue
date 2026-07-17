<template>
  <main class="p-6 md:p-10 max-w-4xl mx-auto">
    <BlogSubNav />

    <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
      Blog · Photography
    </p>
    <h1 class="text-3xl font-bold mb-2">Photography log</h1>
    <p class="text-gray-500 mb-8 max-w-2xl">
      One challenge a week from
      <NuxtLink to="/photo_challenge" class="text-blue-600 hover:underline"
        >the deck</NuxtLink
      >. Post the frames, keep the misses.
    </p>

    <div class="border border-gray-200 bg-gray-50 rounded-lg px-5 py-4 mb-8">
      <p class="text-xs uppercase tracking-wider text-gray-400 mb-2">
        This week's draw · {{ week }}
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-xl font-semibold">
          {{ draw.subject }} × {{ draw.style.name }}
        </span>
        <span
          class="font-mono text-xs bg-gray-800 text-gray-100 rounded-full px-2.5 py-0.5"
        >
          {{ draw.style.settings }}
        </span>
        <span class="flex-1"></span>
        <NuxtLink
          v-if="weekPost"
          :to="weekPost._path"
          class="text-sm text-green-700 font-medium hover:underline"
        >
          Write-up posted →
        </NuxtLink>
        <span v-else class="text-sm text-gray-400">Not shot yet</span>
      </div>
    </div>

    <h2 class="text-lg font-semibold mb-4">Past weeks</h2>
    <div class="flex flex-col gap-3">
      <BlogPostCard v-for="p in posts" :key="p._path" :post="p" />
    </div>
  </main>
</template>

<script setup>
import { weeklyDraw, currentISOWeek } from "~/utils/photoDeck.mjs";

useHead({ title: "Photography Log" });

const week = currentISOWeek();
const draw = weeklyDraw(week);

const { data: posts } = await useAsyncData("blog-photography", () =>
  queryContent("blog/photography").sort({ date: -1 }).find()
);

const weekPost = computed(
  () => posts.value?.find((p) => p.draw?.week === week) ?? null
);
</script>
