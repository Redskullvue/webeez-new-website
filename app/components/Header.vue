<template>
  <div class="w-full p-4 flex items-center justify-center gap-x-10">
    <div
      class="flex items-center justify-around gap-x-2 w-full 2xl:w-3/4 rounded-xl backdrop-blur-3xl py-3 shadow-md shadow-black"
    >
      <img
        src="/images/Webeez-logo-2_prev_ui.png"
        alt="لوگوی وبیز"
        class="w-14 h-14 object-contain"
      />
      <!-- NOTE : No Icon packages remember to add them later here we need a hamburger button for the menu -->
      <!-- Buttons For Desktop View -->
      <div class="lg:flex items-center gap-x-10 text-green-100 hidden">
        <NuxtLink
          :to="{ hash: '#work' }"
          class="relative inline-block cursor-pointer pb-1 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-300 after:transition-all after:duration-300 hover:after:w-full"
          >نمونه کار ها</NuxtLink
        >
        <NuxtLink
          :to="{ hash: '#pricing' }"
          class="relative inline-block cursor-pointer pb-1 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-300 after:transition-all after:duration-300 hover:after:w-full"
          >قیمت ها</NuxtLink
        >
        <NuxtLink
          :to="{ hash: '#contactus' }"
          class="relative inline-block cursor-pointer pb-1 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-300 after:transition-all after:duration-300 hover:after:w-full"
          >تماس باما</NuxtLink
        >
        <NuxtLink
          :to="{ hash: '#about' }"
          class="relative inline-block cursor-pointer pb-1 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-green-300 after:transition-all after:duration-300 hover:after:w-full"
          >درباره ما</NuxtLink
        >
      </div>
      <div>
        <button
          class="rounded-xl text-green-300 p-3 border border-green-300 text-sm cursor-pointer transition-colors duration-300 hover:bg-green-300 hover:text-white"
        >
          درخواست مشاوره
        </button>
      </div>
    </div>
  </div>
</template>

<script setup></script>
