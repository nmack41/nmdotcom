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
      <p class="text-sm text-gray-400 mb-6">Write-up not posted yet</p>

      <div
        class="border border-gray-200 bg-gray-50 rounded-lg px-5 py-4 mb-6"
      >
        <p class="text-xs uppercase tracking-wider text-gray-400 mb-2">
          Subject — what to shoot
        </p>
        <h2 class="text-xl font-semibold mb-2">{{ draw.subject }}</h2>
        <p class="text-gray-600">{{ subjectPrompt }}</p>
      </div>

      <div
        class="border border-gray-200 bg-gray-50 rounded-lg px-5 py-4 mb-6"
      >
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <p class="text-xs uppercase tracking-wider text-gray-400">
            Style — how to shoot
          </p>
          <span class="flex-1"></span>
          <span
            class="text-[11px] uppercase tracking-wide border border-gray-300 rounded-full px-2.5 py-0.5"
          >
            {{ draw.style.cat }}
          </span>
          <span
            class="text-[11px] uppercase tracking-wide bg-gray-200 rounded-full px-2.5 py-0.5"
          >
            Tier {{ draw.style.tier }} · {{ styleTier.name }}
          </span>
        </div>
        <h2 class="text-xl font-semibold mb-2">{{ draw.style.name }}</h2>
        <div
          class="overflow-hidden rounded-md mb-4"
          role="img"
          :aria-label="`Illustration of the ${draw.style.name} photography technique`"
        >
          <div aria-hidden="true">
            <PhotoStyleArt :name="draw.style.name" />
          </div>
        </div>
        <p
          class="font-mono text-xs bg-gray-800 text-gray-100 rounded-md px-3 py-2 mb-4"
        >
          {{ draw.style.settings }}
        </p>
        <h3 class="text-sm font-semibold mb-1">Why it works</h3>
        <p class="text-gray-600 mb-4">{{ draw.style.why }}</p>
        <h3 class="text-sm font-semibold mb-1">How to shoot it</h3>
        <p class="text-gray-600">{{ draw.style.how }}</p>
      </div>

      <p class="text-sm text-gray-500">
        This page is available as soon as the weekly draw is set. When its
        write-up is published, this URL will open that post instead.
      </p>
    </article>
  </main>
</template>

<script setup>
import {
  STYLE_TIERS,
  SUBJECT_PROMPTS,
  weeklyDraw,
} from "~/utils/photoDeck.mjs";

const route = useRoute();
const routeWeek = Array.isArray(route.params.week)
  ? route.params.week[0]
  : route.params.week;
const week = String(routeWeek).toUpperCase();

if (!/^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/.test(week)) {
  throw createError({ statusCode: 404, statusMessage: "Challenge week not found" });
}

const draw = weeklyDraw(week);
const subjectPrompt = SUBJECT_PROMPTS[draw.subject];
const styleTier = STYLE_TIERS.find((tier) => tier.id === draw.style.tier);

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
