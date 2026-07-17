<template>
  <main class="p-6 md:p-10 max-w-4xl mx-auto">
    <BlogSubNav />

    <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
      Blog · Climbing
    </p>
    <h1 class="text-3xl font-bold mb-2">Climbing journal</h1>
    <p class="text-gray-500 mb-8 max-w-2xl">
      Session notes, videos, and one challenge per month with weekly
      check-ins.
    </p>

    <NuxtLink
      v-if="monthly"
      :to="monthly._path"
      class="block border border-amber-200 border-l-4 border-l-amber-600 bg-amber-50 rounded-lg px-5 py-4 mb-8 hover:border-amber-400 transition-colors"
    >
      <p class="text-xs uppercase tracking-wider text-amber-700 mb-1">
        Current monthly challenge
      </p>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="text-xl font-semibold">{{ monthly.challenge?.goal }}</span>
        <span class="text-sm text-gray-500">
          {{ checkins }} weekly check-in{{ checkins === 1 ? "" : "s" }}
        </span>
      </div>
    </NuxtLink>

    <h2 class="text-lg font-semibold mb-4">Posts</h2>
    <div class="flex flex-col gap-3">
      <BlogPostCard v-for="p in posts" :key="p._path" :post="p" />
    </div>
  </main>
</template>

<script setup>
useHead({ title: "Climbing Journal" });

const { data: posts } = await useAsyncData("blog-climbing", () =>
  queryContent("blog/climbing").sort({ date: -1 }).find()
);

const monthly = computed(
  () => posts.value?.find((p) => p.type === "monthly-challenge") ?? null
);

const checkins = computed(() =>
  monthly.value
    ? posts.value.filter(
        (p) =>
          p.type === "weekly-challenge" &&
          p.challenge?.parent === monthly.value._path
      ).length
    : 0
);
</script>
