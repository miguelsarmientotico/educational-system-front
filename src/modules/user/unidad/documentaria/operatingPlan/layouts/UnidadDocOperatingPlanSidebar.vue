<script setup lang="ts">
import UserSidebar from '@/core/components/organisms/sidebar/UserSidebar.vue';
import UserCardProfile from '@/core/components/molecules/sidebar/UserCardProfile.vue';
import UnidadDocOperatingPlanNavigationOptions from './UnidadDocOperatingPlanNavigationOptions.vue';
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
      <UnidadDocOperatingPlanNavigationOptions />
    </template>
  </UserSidebar>
</template>
