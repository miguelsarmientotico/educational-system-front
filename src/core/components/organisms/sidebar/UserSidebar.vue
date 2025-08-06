<script setup lang="ts">
</script>
<template>
  <aside>
    <div class="user-sidebar">
      <div class="user-sidebar__profile">
        <slot name="profile">
          Profile Component
        </slot>
      </div>
      <div class="user-sidebar__type-options">
        <slot name="type-options">
          TypeOptions Component
        </slot>
      </div>
      <div class="user-sidebar__navigation">
        <slot name="navigation">
          Navigation Component
        </slot>
      </div>
      <div class="user-sidebar__options">
        <slot name="options">
          Options Component
        </slot>
      </div>
    </div>
  </aside>
</template>
<style lang="scss" scoped>
</style>
