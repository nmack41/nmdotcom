<template>
  <main class="p-6 md:p-10 max-w-3xl mx-auto">
    <h1 class="text-3xl font-bold mb-8">Updates</h1>

    <article
      v-for="u in updates"
      :key="u._path"
      class="border-b border-gray-200 pb-8 mb-8 last:border-0"
    >
      <p class="text-sm text-gray-400 font-mono">{{ u.date }}</p>
      <h2 class="text-xl font-semibold mb-3">{{ u.title }}</h2>
      <div class="prose prose-gray max-w-none">
        <ContentRenderer :value="u" />
      </div>
    </article>
  </main>
</template>

<script setup>
useHead({ title: "Updates" });

const { data: updates } = await useAsyncData("updates", () =>
  queryContent("updates").sort({ date: -1 }).find()
);
</script>
