<template>
  <figure v-if="id" class="my-6" :class="vertical && 'max-w-xs mx-auto'">
    <div
      class="relative w-full rounded-lg overflow-hidden bg-gray-900"
      :class="vertical ? 'aspect-[9/16]' : 'aspect-video'"
    >
      <iframe
        class="absolute inset-0 w-full h-full"
        :src="`https://www.youtube-nocookie.com/embed/${id}`"
        :title="caption || 'YouTube video'"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
    <figcaption v-if="caption" class="text-sm text-gray-500 text-center mt-2">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<script setup>
defineProps({
  id: { type: String, default: "" },
  caption: { type: String, default: "" },
  vertical: { type: Boolean, default: false }, // Shorts / portrait video
});
</script>
