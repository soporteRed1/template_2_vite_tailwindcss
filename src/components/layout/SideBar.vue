<template>
  <div class="container-sidebar flex-grow-1 relative">
    <aside class="sidebar sticky top-[120px] pb-[30px]">
      <div class="sidebar-inner-container">
        <slot></slot>
      </div>
    </aside>
  </div>
</template>

<script setup>
// No script needed for simple sticky behavior with Tailwind
</script>
