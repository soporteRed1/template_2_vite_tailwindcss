<template>
  <div id="BlogView">
    <HeaderPage title="Blog" />
    <div class="container mx-auto px-4 w-full max-w-[1320px] section-page py-10">
      <div class="flex flex-wrap -mx-4">
        <div id="blogContent" class="w-full lg:w-8/12 px-4 flex-grow mb-8 lg:mb-0">
          <router-view />
        </div>
        <div id="blogSideBar" class="w-full lg:w-4/12 px-4 flex flex-col flex-grow">
          <SideBar>
            <BlogSideBar></BlogSideBar>
          </SideBar>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import HeaderPage from '@/components/layout/HeaderPage.vue'
import BlogSideBar from '@/components/view/blog/BlogSideBar.vue'
import SideBar from '@/components/layout/SideBar.vue'
</script>

<style scoped>
@media(min-width: 992px){
  #blogSideBar :deep(.sidebar-inner-container){
    max-width: 320px;
    margin-left: auto;
  }
}
</style>
