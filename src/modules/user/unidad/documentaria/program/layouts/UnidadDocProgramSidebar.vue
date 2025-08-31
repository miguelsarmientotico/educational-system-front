<script setup lang="ts">
import UserSidebar from '@/core/components/organisms/sidebar/UserSidebar.vue';
import UserCardProfile from '@/core/components/molecules/sidebar/UserCardProfile.vue';
import UnidadDocProgramNavigationOptions from './UnidadDocProgramNavigationOptions.vue';
import MainCardNavigation from '@/core/components/organisms/sidebar/MainCardNavigation.vue';


</script>
<template>
  <UserSidebar>
    <template #profile>
      <UserCardProfile />
    </template>
    <template #navigation>
      <MainCardNavigation />
    </template>
    <template #options>
      <UnidadDocProgramNavigationOptions />
    </template>
  </UserSidebar>
</template>
