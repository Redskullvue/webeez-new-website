<template>
  <div class="flex items-center justify-center flex-col gap-y-10">
    <div class="flex items-center justify-center gap-x-3">
      <img
        v-for="(image, index) in floatingIcons"
        :key="index"
        :src="'../../images/' + image.src"
        alt="bale-icon"
        class="w-10 absolute z-20"
        :style="{
          left: image.left,
          top: image.top,
          opacity: image.opacity,
          animation: `float ${image.duration}s ease-in-out infinite`,
          animationDelay: `${image.delay}s`,
        }"
      />
    </div>
    <h2 class="text-white font-bold text-xl z-30">
      کسب و کار خود را به شبکه های مجازی ببرید
    </h2>
    <p class="text-white text-center text-base max-w-[60ch] z-30">
      در وبیز برای تاثیر گذاری بر برندینگ شما بهتون کمک میکنیم ربات اختصاصی
      خودتون رو بسازید و مدیریت کنید
    </p>
  </div>
</template>

<script setup>
const images = ["bale.png", "Rubika.png", "Telegram.svg"];

const floatingIcons = [];

// Here we create each icon with diffrenet position and animation timing
for (let i = 0; i < 90; i++) {
  const randomImage = images[Math.floor(Math.random() * images.length)];
  floatingIcons.push({
    src: randomImage,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 95}%`,
    duration: 3 + Math.random() * 4,
    opacity: 0.3 + Math.random() * 0.5,
    rotate: Math.random() * 360,
    delay: Math.random() * 2,
  });
}
</script>

<style>
@keyframes float {
  0% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
  100% {
    transform: translateY(0px) rotate(0deg);
  }
}
</style>
