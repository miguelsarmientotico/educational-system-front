<script setup lang="ts">
import MainTemplate from '@/core/components/templates/MainTemplate.vue';
import SuperadminMainSidebar from './SuperadminMainSidebar.vue';
</script>
<template>
  <MainTemplate>
    <template #sidebar>
      <SuperadminMainSidebar />
    </template>
  </MainTemplate>
</template>
