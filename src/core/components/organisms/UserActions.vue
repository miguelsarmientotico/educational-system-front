<script setup lang="ts">
import { reactive } from "vue";
import AppLogoComplete from "../atoms/AppLogoComplete.vue";
import { useAuthService } from "@/core/services/auth-service";
import { useAccountStore } from "@/core/store/account";

const authService = useAuthService();
const accountStore = useAccountStore();

const items = reactive([
  {
    separator: true
  },
  {
    label: 'Opciones',
    items: [
      {
        label: 'Cerrar Sesion',
        icon: 'pi pi-sign-out',
        command: () => {
          authService.logout();
        },
      }
    ]
  },
  {
    separator: true
  }
]);

</script>

<template>
    <div
        class="hidden config-panel absolute top-[3.25rem] right-0 w-64  bg-surface-0 dark:bg-surface-900 border border-surface rounded-border origin-top shadow-[0px_3px_5px_rgba(0,0,0,0.02),0px_0px_2px_rgba(0,0,0,0.05),0px_1px_4px_rgba(0,0,0,0.08)]"
    >
    <Menu :model="items" class="w-full md:w-60">
            <template #start>
                <span class="inline-flex items-center gap-1 px-2 py-2">
                  <AppLogoComplete />
                </span>
            </template>
            <template #item="{ item, props }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                </a>
            </template>
            <template #end>
                <button v-ripple class="relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200">
                    <Avatar :image="accountStore.profile.avatar_url" class="mr-2" shape="circle" />
                    <span class="inline-flex flex-col items-start">
            <span class="font-bold">{{accountStore.profile.name}}</span>
            <span class="text-sm">{{accountStore.profile.email}}</span>
            <span class="text-sm">{{accountStore.profile.role}}</span>
                    </span>
                </button>
            </template>
        </Menu>
    </div>
</template>
