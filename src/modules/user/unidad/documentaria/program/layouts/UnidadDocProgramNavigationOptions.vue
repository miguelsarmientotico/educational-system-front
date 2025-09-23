<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppMenuItem from '@/core/components/organisms/sidebar/AppMenuItem.vue';
import { useProgramStateService } from '@/core/services/programState-service';
import type { Program } from '@/core/models/Program';
import { ProgramState } from '@/core/enums/program';

const append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};

const route = useRoute();
const {programId} = route.params;

const programStateService = useProgramStateService();

const program = ref<Partial<Program>>();

const dispatchState = computed(()=> {
  if(
    program.value?.state === ProgramState.PENDIENTE ||
    program.value?.state === ProgramState.OBSERVADO
  ) {
    return true;
  }
  else {
    return false;
  }
});

const viewObserve = computed(() => {
  if(program.value?.state === ProgramState.OBSERVADO) {
    return true;
  }
  else {
    return false;
  }
})

onMounted(async() => {
  await programStateService.getProgramById(programId as unknown as number);
  program.value = programStateService.program;
})

//const parentRoute = route.matched[route.matched.length-2].path;
const parentRoute = route.fullPath.split('/').slice(0, -1).join('/');
const model = ref([
  {
    label: 'Opciones',
    items: [
      { label: 'Cursos', icon: 'pi pi-fw pi-building', to: append(parentRoute, 'courses'), class: 'rotated-icon' },
    ]
  },
  {separator: true},
]);

// DispatchDialog
const dispatchDialog = ref(false);
const sendDispatchDialog = async () => {
  let newState = undefined;
  if(program.value?.state === ProgramState.PENDIENTE) {
    newState = ProgramState.EN_REVISION;
  }
  else if(program.value?.state === ProgramState.OBSERVADO) {
    newState = ProgramState.CORREGIDO;
  }
  await programStateService.updateProgramUnit(programId as unknown as number, {
    state: newState
  });
  dispatchDialog.value = false;
}

const viewObserveDialog = ref(false);

</script>
<template>
  <div class="user-navigation-options card">
    <ul class="layout-menu mb-8">
      <template v-for="(item, i) in model" :key="item">
        <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
        <li v-if="item.separator" class="menu-separator"></li>
      </template>
    </ul>
    <Divider v-if="dispatchState" />
    <div class="flex flex-col gap-4 mt-8" v-if="dispatchState">
      <Button label="Enviar" severity="success" rounded @click="dispatchDialog = true" />
    </div>
    <Divider v-if="viewObserve" />
    <div class="flex flex-col gap-4 mt-8" >
      <Button
        v-if="viewObserve"
        label=">> Ver Observacion"
        severity="warn"
        @click="viewObserveDialog = true"
        outlined
        rounded
      />
    </div>
  </div>
  <!-- SendDialog -->
  <Dialog v-model:visible="dispatchDialog" :style="{ width: '450px' }" header="Enviar" :modal="true">
    <div class="flex items-center gap-4">
      <i class="pi pi-exclamation-triangle !text-3xl" />
      Esta seguro que desea enviar el programa?
    </div>
    <template #footer>
      <Button label="No" icon="pi pi-times" text @click="dispatchDialog = false" />
      <Button label="Si" icon="pi pi-check" @click="sendDispatchDialog" />
    </template>
  </Dialog>
  <!-- ViewObserveDialog -->
  <Dialog v-model:visible="viewObserveDialog" :style="{ width: '840px' }" header="Observar" :modal="true">
    <div v-html="program?.observation">
    </div>
  </Dialog>
</template>
<style lang="css" scoped>
.user-navigation-options{
  max-width: 20rem;
}
</style>
