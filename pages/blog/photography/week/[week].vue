<template>
  <main class="p-6 md:p-10 max-w-3xl mx-auto">
    <BlogSubNav />

    <article>
      <p class="text-xs uppercase tracking-wider text-gray-400 mb-1">
        Blog · Photography · Weekly challenge
      </p>
      <h1 class="text-3xl font-bold mb-1">
        {{ week }}: {{ draw.subject }} × {{ draw.style.name }}
      </h1>
      <p class="text-sm text-gray-400 mb-6">No write-up yet</p>

      <BlogPhotoDrawCards :subject="draw.subject" :style-name="draw.style.name" />

      <p class="text-sm text-gray-500">
        The draw for this week is already set. Once the write-up goes up,
        this page will send you to that post instead.
      </p>
    </article>
  </main>
</template>

<script setup>
import { weeklyDraw } from "~/utils/photoDeck.mjs";

const route = useRoute();
const routeWeek = Array.isArray(route.params.week)
  ? route.params.week[0]
  : route.params.week;
const week = String(routeWeek).toUpperCase();

if (!/^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/.test(week)) {
  throw createError({ statusCode: 404, statusMessage: "Challenge week not found" });
}

const draw = weeklyDraw(week);

const { data: weekPost } = await useAsyncData(
  `blog-photography-week-${week}`,
  async () => {
    const posts = await queryContent("blog/photography").find();
    return posts.find((post) => post.draw?.week === week) ?? null;
  }
);

if (weekPost.value) {
  await navigateTo(weekPost.value._path, { redirectCode: 302 });
}

useHead({
  title: `${week}: ${draw.subject} × ${draw.style.name}`,
});
</script>
