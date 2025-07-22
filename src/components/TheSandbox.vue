<script setup lang="ts">

</script>
<template>
    <div class="force-visible-override">
      <router-view></router-view>
    </div>
</template>
<style scoped>
.force-visible-override > div{
  /*
  display: block;
  */
}
</style>
