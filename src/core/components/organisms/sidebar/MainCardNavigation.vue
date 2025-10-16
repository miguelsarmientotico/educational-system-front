<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};
const parentRoute = route.matched[route.matched.length-2].path;

interface RouteHistory {
  label: string,
  name?: string,
}

declare module 'vue-router' {
  interface RouteMeta {
    routeParentHistory?: RouteHistory[];
    routeChildrenHistory?: RouteHistory[];
  }
}

const itemsRoutes = computed(() => {
  return [
    ...(route.meta.routeParentHistory ?? []),
    ...(route.meta.routeChildrenHistory ?? []),
  ];
})

function navigate(name: string) {
  router.push({name})
}

</script>
<template>
  <div class="user-card-navigation card flex justify-center flex-col gap-2">
    <template v-for="(item, index) in itemsRoutes" :key="index">
      <Button v-if="item.name" :label="item.label" severity="primary" variant="outlined" @click="navigate(item.name)" />
      <Button v-else :label="item.label" severity="secondary" variant="outlined" disabled />
    </template>
  </div>
</template>
<style lang="css" scoped>
.user-card-navigation {
  max-width: 20rem;
}
</style>
