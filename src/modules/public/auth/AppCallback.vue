<script setup lang="ts">
import { useSessionStore } from '@/core/store/session';
import { onBeforeMount } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const session = useSessionStore();
onBeforeMount(() => {
  session.authCallback(route.query.token as string)
})
</script>
