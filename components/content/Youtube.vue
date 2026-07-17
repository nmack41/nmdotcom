<template>
  <figure v-if="id" class="my-6">
    <div class="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-900">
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
});
</script>
