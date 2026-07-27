<template>
  <nav class="flex gap-5 text-sm border-b border-gray-200 pb-3 mb-8">
    <NuxtLink
      v-for="l in links"
      :key="l.to"
      :to="l.to"
      class="text-gray-500 hover:text-gray-900"
      :class="{
        'font-semibold text-gray-900 underline underline-offset-4': isActive(l.to),
      }"
    >
      {{ l.label }}
    </NuxtLink>
  </nav>
</template>

<script setup>
const route = useRoute();
const links = [
  { to: "/blog", label: "All" },
  // { to: "/blog/climbing", label: "Climbing" }, // hidden for now, still WIP
  { to: "/blog/photography", label: "Photography" },
];

function isActive(to) {
  return to === "/blog"
    ? route.path === "/blog"
    : route.path === to || route.path.startsWith(`${to}/`);
}
</script>
