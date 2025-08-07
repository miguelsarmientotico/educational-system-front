<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();
const append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};
const parentRoute = route.matched[route.matched.length-2].path;

interface RouteHistory {
  name: string,
  url: string,
}

declare module 'vue-router' {
  interface RouteMeta {
    routeParentHistory?: RouteHistory[];
    routeChildrenHistory?: RouteHistory[];
  }
}
onMounted(() => {
  const routeHistory = [
    ...(route.meta.routeParentHistory ?? []),
    ...(route.meta.routeChildrenHistory ?? []),
  ];
  if(routeHistory.length > 0){
    items.value = routeHistory.map((item) => {
      return {
        label: `${item.name}`,
        command: () => {
          router.push(append( parentRoute, item.url));
        }
      };
    });
  }
});

const items = ref([
  {
    label: 'Programmatic',
    command: () => {
      router.push('/introduction');
    }
  },
  {
    label: 'Test',
    command: () => {
      router.push('/introduction');
    }
  }
]);
</script>
<template>
  <div class="user-card-navigation card flex justify-center">
    <PanelMenu :model="items" class="w-full md:w-80">
      <template #item="{ item }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
          <a v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="href" @click="navigate">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
          </a>
        </router-link>
        <a v-else v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="item.url" :target="item.target">
          <span :class="item.icon" />
          <span class="ml-2">{{ item.label }}</span>
          <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
        </a>
      </template>
    </PanelMenu>
  </div>
</template>
<style lang="css" scoped>
.user-card-navigation {
  max-width: 20rem;
}
</style>
