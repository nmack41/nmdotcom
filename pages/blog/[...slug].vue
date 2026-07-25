<template>
  <main class="p-6 md:p-10 max-w-3xl mx-auto">
    <BlogSubNav />
    <ContentDoc>
      <template #default="{ doc }">
        <article>
          <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
            Blog
            <template v-if="streamLabel"> · {{ streamLabel }}</template>
            <template v-if="doc.type"> · {{ doc.type.replace(/-/g, " ") }}</template>
          </p>
          <h1 class="text-3xl font-bold mb-1">{{ doc.title }}</h1>
          <p class="text-sm text-gray-400 mb-6">
            {{ shortDate(doc.date) }}
            <span v-if="doc.tags?.length"> · {{ doc.tags.join(", ") }}</span>
          </p>

          <BlogChallengeMeta :doc="doc" />

          <BlogPhotoDrawCards
            v-if="doc.draw"
            :subject="doc.draw.subject"
            :style-name="doc.draw.style"
          />

          <template v-if="doc.videos?.length">
            <Youtube
              v-for="v in doc.videos"
              :key="v.id"
              :id="v.id"
              :caption="v.caption"
            />
          </template>

          <div class="prose prose-gray max-w-none">
            <ContentRenderer :value="doc" />
          </div>
        </article>
      </template>

      <template #not-found>
        <h1 class="text-2xl font-bold mb-2">Post not found</h1>
        <p class="text-gray-500">
          Sorry, the requested blog post could not be found.
          <NuxtLink to="/blog" class="text-blue-600 hover:underline">Back to the blog</NuxtLink>
        </p>
      </template>
    </ContentDoc>
  </main>
</template>

<script setup>
const route = useRoute();

const STREAMS = { climbing: "Climbing", photography: "Photography" };
const streamLabel = computed(() => {
  const first = Array.isArray(route.params.slug)
    ? route.params.slug[0]
    : route.params.slug;
  return STREAMS[first] ?? "";
});

function shortDate(d) {
  if (!d) return "";
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}
</script>
