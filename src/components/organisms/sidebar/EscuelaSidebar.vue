<script setup lang="ts">
import UserSidebar from './UserSidebar.vue';
import UserCardProfile from '@/components/molecules/sidebar/UserCardProfile.vue';
import UserCardTypeNavigation from '@/components/molecules/sidebar/UserCardTypeNavigation.vue';
import UserCardNavigation from './UserCardNavigation.vue';


</script>
<template>
  <UserSidebar>
    <template #profile>
      <UserCardProfile />
    </template>
    <template #type-options>
      <UserCardTypeNavigation />
    </template>
    <template #navigation>
      <UserCardNavigation />
    </template>
    <template #options>
      <slot></slot>
    </template>
  </UserSidebar>
</template>
