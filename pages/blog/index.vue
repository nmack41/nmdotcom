<template>
  <main class="p-6 md:p-10 max-w-4xl mx-auto">
    <BlogSubNav />

    <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">Blog</p>
    <h1 class="text-3xl font-bold mb-2">Training logs, in public.</h1>
    <!-- Climbing intro restored later:
      Two ongoing experiments: getting stronger on the wall, and learning to
      see through a lens. Progress posted weekly, honestly. -->
    <p class="text-gray-500 mb-8 max-w-2xl">
      Learning to see through a lens. Progress posted weekly, honestly.
    </p>

    <div class="grid gap-4 sm:grid-cols-2 mb-10">
      <!-- Climbing hidden for now, still WIP. Restore when ready.
      <NuxtLink
        to="/blog/climbing"
        class="block border border-gray-200 rounded-lg p-5 hover:border-gray-400 transition-colors"
      >
        <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
          /blog/climbing
        </p>
        <h2 class="text-xl font-semibold mb-1">Climbing</h2>
        <p class="text-sm text-gray-500">
          A progress journal with session videos. One challenge per month,
          weekly check-ins toward it.
        </p>
      </NuxtLink>
      -->

      <NuxtLink
        to="/blog/photography"
        class="block border border-gray-200 rounded-lg p-5 hover:border-gray-400 transition-colors"
      >
        <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
          /blog/photography
        </p>
        <h2 class="text-xl font-semibold mb-1">Photography</h2>
        <p class="text-sm text-gray-500">
          Learning the α6300 one week at a time. Each week the deck deals a
          subject and a technique, and the post shows what came back.
        </p>
      </NuxtLink>
    </div>

    <h2 class="text-lg font-semibold mb-4">Recent posts</h2>
    <div class="flex flex-col gap-3">
      <BlogPostCard v-for="p in recent" :key="p._path" :post="p" />
    </div>
  </main>
</template>

<script setup>
useHead({ title: "Blog" });

// Scoped to photography while climbing is hidden. Restore "blog" to include both.
const { data: recent } = await useAsyncData("blog-recent", () =>
  queryContent("blog/photography").sort({ date: -1 }).limit(6).find()
);
</script>
