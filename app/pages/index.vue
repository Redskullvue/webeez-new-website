<template>
  <div class="w-full flex items-center flex-col">
    <div class="w-full flex items-center justify-center">
      <div
        class="w-1/2 bg-green-900 min-h-screen hidden lg:flex items-center justify-center bg-blend-overlay flex-col bg-[url('/images/doodle.png')]"
      >
        <h1
          class="w-full my-7 text-white font-bold text-2xl flex items-center justify-center"
        >
          به تیم طراحی و توسعه
          <img
            src="/images/Webeez_prev_ui.png"
            alt="webeez-logo2"
            class="w-24 mx-3"
          />
          خوش آمدید
        </h1>
        <TopicWheel />
      </div>
      <div
        class="flex flex-col w-1/2 overflow-y-scroll min-h-screen max-h-screen"
        ref="scrollContainer"
      >
        <!-- #Website -->
        <div
          class="p-3 w-full bg-emerald-900 min-h-screen flex flex-col gap-x-3"
        >
          <div
            class="mt-4 flex items-center justify-center gap-8 min-h-screen flex-col lg:flex-row"
            id="website"
          >
            <h2 class="max-w-[25ch] text-center text-white font-bold text-xl">
              طراحی انواع وبسایت های فروشگاهی ، شرکتی و 3 بعدی
            </h2>
            <img
              src="/images/Hero1.png"
              alt="Hero-image"
              class="w-50 object-contain transition-all animate-bounce"
              style="
                animation-iteration-count: infinite;
                animation-duration: 3000ms;
              "
            />
          </div>
        </div>
        <!-- #BOTS -->
        <div
          id="bots"
          class="w-full bg-teal-600 min-h-screen flex items-center justify-center relative overflow-hidden"
        >
          <BotsView />
        </div>
        <!-- # -->
        <div
          id="work"
          class="w-full bg-cyan-900 min-h-screen flex items-center justify-center"
        ></div>
        <div
          id="pricing"
          class="w-full bg-slate-600 min-h-screen flex items-center justify-center"
        ></div>
        <div
          id="about"
          class="w-full bg-green-900 min-h-screen flex items-center justify-center"
        ></div>
        <div
          id="contactus"
          class="w-full bg-gray-800 min-h-screen flex items-center justify-center"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();
const scrollContainer = ref(null);
const activeRouteHash = ref("");

// Watching the hash changes in routes
watch(
  () => route.hash,
  async (newHash) => {
    if (!newHash || newHash === activeRouteHash.value) return;
    await nextTick();
    const container = scrollContainer.value;
    const targetEl = document.querySelector(newHash);
    if (container && targetEl) {
      const offsetTop = targetEl.offsetTop - container.offsetTop;
      container.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  },
  { immediate: true },
);

// When user scrolls inside the container
let scrollTimeout = null;
let observer = null;

function updateHashFromScroll() {
  if (!scrollContainer.value) return;
  const container = scrollContainer.value;
  const scrollTop = container.scrollTop;
  const sections = [
    "#website",
    "#bots",
    "#work",
    "#pricing",
    "#about",
    "#contactus",
  ];

  let visibleSection = sections[0];
  for (const section of sections) {
    const el = document.querySelector(section);
    if (el) {
      const offsetTop = el.offsetTop - container.offsetTop;
      if (scrollTop + 400 >= offsetTop) {
        visibleSection = section;
      }
    }
  }
  if (visibleSection && visibleSection !== route.hash) {
    // Update URL without causing a scroll (replaceState to avoid scroll trigger loop)
    router.replace({ hash: visibleSection });
  }
}
function onScroll() {
  // Debounce for performance
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    updateHashFromScroll();
  }, 50);
}
onMounted(() => {
  if (!router.hash) {
    router.replace({ hash: "#website" });
  }
  // Attach scroll listener to the right container
  if (scrollContainer.value) {
    scrollContainer.value.addEventListener("scroll", onScroll);
    // initial sync
    updateHashFromScroll();
  }
});

onUnmounted(() => {
  if (scrollContainer.value) {
    scrollContainer.value.removeEventListener("scroll", onScroll);
  }
  if (scrollTimeout) clearTimeout(scrollTimeout);
});
</script>
