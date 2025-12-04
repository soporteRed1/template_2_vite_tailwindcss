<template>
  <div class="headerPage relative py-9 bg-[var(--tm-color)] text-white z-10 before:content-[''] before:block before:absolute before:inset-0 before:bg-gradient-to-t before:from-transparent before:to-[var(--tm-color)] before:mix-blend-multiply before:filter before:hue-rotate-[40deg]">
    <div class="container mx-auto px-4 w-full max-w-[1320px] relative z-10">
      <h1 class="title-page text-3xl text-center font-bold uppercase m-0 md:text-[22px]">
        {{ title }}
      </h1>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>
