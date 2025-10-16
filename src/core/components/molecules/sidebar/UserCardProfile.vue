<script setup lang="ts">
import { useAccountStore } from '@/core/store/account';
import { Avatar } from 'primevue';

const accountStore = useAccountStore();
</script>
<template>
  <article>
    <div class="user-card-profile card ">
      <div class="user-card-profile__avatar">
        <Avatar :image="accountStore.profile.avatar_url" size="xlarge" shape="circle" />
      </div>
      <div class="user-card-profile__data flex flex-col gap-0.5">
        <span class="text-lg italic text-center">
          {{accountStore.profile.name}}
        </span>
        <span class="text-base subpixel-antialiased text-gray-400 text-center overflow-ellipsis">
          {{accountStore.profile.email}}
        </span>
        <span class="text-base subpixel-antialiased text-gray-400 text-center">
          Escuela Posgrado
        </span>
      </div>
    </div>
  </article>
</template>
<style scoped lang="css">
.user-card-profile {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  max-width: 20rem;
  column-gap: 5px;
}
.user-card-profile__avatar {
  flex: 0 0 auto;
}
.user-card-profile__data {
  flex: 1 1 0%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.user-card-profile__data span {
  white-space: normal; /* Permite saltos de línea */
  word-wrap: break-word; /* Rompe palabras largas si es necesario */
  overflow-wrap: break-word; /* Alternativa moderna */
  overflow: hidden;
}
</style>
