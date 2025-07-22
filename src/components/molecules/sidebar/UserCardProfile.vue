<script setup lang="ts">
import { Avatar } from 'primevue';
</script>
<template>
  <article>
    <div class="user-card-profile card">
      <Avatar image="https://picsum.photos/id/64/200/200" class="mr-2" size="xlarge" shape="circle" />
      <div class="flex flex-col gap-0.5">
        <span class="text-lg italic text-center">
          Miguel Angel Sarmiento Tico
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
  column-gap: 20px;
}
</style>
