<template>
  <ClientOnly>
    <div class="w-full flex items-center justify-center flex-col gap-y-3">
      <NuxtLink
        v-for="topic in topics"
        :to="{ hash: topic.id }"
        :key="topic.id"
        class="font-bold max-w-[40ch] text-center transition-all duration-300 flex items-center gap-x-10 w-full my-3"
        :class="
          topic.id === route.hash
            ? 'scale-150 text-white translate-x-20'
            : 'text-gray-300 scale-75 hover:scale-105'
        "
      >
        <div
          class="min-w-2 min-h-2 rounded-full"
          :class="topic.id === route.hash ? 'bg-green-300' : 'bg-gray-400'"
        ></div>

        <p>{{ topic.text }}</p>
      </NuxtLink>
    </div>
  </ClientOnly>
</template>

<script setup>
const route = useRoute();
const topics = ref([
  { id: "#website", text: "  طراحی وبسایت ، استراتژی و برندسازی  " },
  {
    id: "#bots",
    text: "توسعه بات های تلگرام ، بله و روبیکا",
  },
  {
    id: "#work",
    text: "نمونه کار های ما ",
  },
  {
    id: "#pricing",
    text: "نحوه قیمت گذاری ",
  },
  {
    id: "#about",
    text: "درباره ما",
  },
  {
    id: "#contactus",
    text: "تماس با ما",
  },
]);
</script>
