<template>
  <NuxtLink
    :to="post._path"
    class="flex items-baseline gap-4 border border-gray-200 rounded-lg px-5 py-4 hover:border-gray-400 transition-colors"
  >
    <span class="text-xs text-gray-400 font-mono min-w-[6.5rem] tabular-nums">
      {{ shortDate }}
    </span>
    <span class="flex-1 min-w-0">
      <span class="block font-medium text-gray-900">{{ post.title }}</span>
      <span v-if="post.description" class="block text-sm text-gray-500 mt-0.5">
        {{ post.description }}
      </span>
    </span>
    <BlogTypeBadge :type="post.type" />
  </NuxtLink>
</template>

<script setup>
const props = defineProps({ post: { type: Object, required: true } });

const shortDate = computed(() =>
  props.post.date ? new Date(props.post.date).toISOString().slice(0, 10) : ""
);
</script>
