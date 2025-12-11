<template>
  <section class="w-full bg-primary py-14 overflow-hidden">
    <div
      class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-10 px-4"
    >
      <!-- =======================
      LEFT : IMAGE BLOCK
      ======================== -->
      <div
        class="w-full max-w-[600px] mx-auto relative rounded-xl overflow-hidden h-[420px] lg:h-[500px]"
      >
        <NuxtImg
          src="/img/assistant_1.webp"
          class="image_assistant rounded-xl w-full h-full object-cover"
        />
        <span
          class="size-24 md:size-32 lg:size-44 pt-5 pl-5 bg-primary absolute bottom-0 right-0 rounded-tl-xl flex"
        >
          <span
            class="size-full bg-white rounded-xl flex items-center justify-center"
          >
            <span
              class="icon-[solar--arrow-right-up-linear] text-3xl md:text-5xl lg:text-8xl text-primary"
            ></span>
          </span>
        </span>
      </div>

      <!-- =======================
      RIGHT : SLIDER CONTENT
      ======================== -->
      <div 
        class="w-full max-w-[900px] mx-auto overflow-hidden relative"
      >
        <!-- MOBILE: Horizontal scroll -->
        <div
          class="flex gap-6 lg:hidden overflow-x-auto snap-x snap-mandatory pb-4"
          ref="horizontalScroll"
        >
          <div
            v-for="(item, index) in contentArray"
            :key="index"
            class="min-w-[85%] bg-white rounded-xl p-6 shadow-md snap-start"
          >
            <h1 class="text-lg font-bold">{{ item.title }}</h1>
            <p class="text-base">{{ item.description }}</p>
          </div>
        </div>

        <!-- DESKTOP: Vertical scroll -->
        <div
          class="hidden lg:flex flex-col gap-4 overflow-y-auto max-h-[450px] pr-2"
          ref="verticalScroll"
        >
          <div
            v-for="(item, index) in contentArray"
            :key="index"
            class="w-full bg-white rounded-xl p-6 shadow-md"
          >
            <h1 class="text-lg font-bold">{{ item.title }}</h1>
            <p class="text-base">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const contentArray = [
  {
    title: "Virtual Office Address",
    description:
      "Establish a prestigious business address in prime Indian locations to elevate your brand image.",
  },
  {
    title: "Mail Handling",
    description:
      "Secure mail forwarding and handling services to ensure you never miss important documents.",
  },
  {
    title: "Meeting Room Access",
    description:
      "Conduct professional meetings in our fully equipped meeting rooms across India.",
  },
  {
    title: "Business Support Services",
    description:
      "Enhance your business with receptionist services, call answering, and admin support.",
  },
];

// Auto Scroll Logic
const horizontalScroll = ref(null);
const verticalScroll = ref(null);

onMounted(() => {
  // 👉 Mobile auto-horizontal-scroll
  const mobileInterval = setInterval(() => {
    if (horizontalScroll.value) {
      horizontalScroll.value.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  }, 3500);

  // 👉 Desktop auto-vertical-scroll
  const desktopInterval = setInterval(() => {
    if (verticalScroll.value) {
      verticalScroll.value.scrollBy({
        top: 250,
        behavior: "smooth",
      });
    }
  }, 3500);

  onBeforeUnmount(() => {
    clearInterval(mobileInterval);
    clearInterval(desktopInterval);
  });
});
</script>

<style scoped>
.image_assistant {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Hide scrollbar for cleaner UI */
::-webkit-scrollbar {
  width: 0;
  height: 0;
}
</style>
