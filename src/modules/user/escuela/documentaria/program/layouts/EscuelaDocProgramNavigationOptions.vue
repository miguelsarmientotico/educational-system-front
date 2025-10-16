<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import AppMenuItem from '@/core/components/organisms/sidebar/AppMenuItem.vue';
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { toTypedSchema } from '@vee-validate/yup';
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

const sendState = computed(()=> {
  if(
    program.value?.state === ProgramState.CORREGIDO ||
    program.value?.state === ProgramState.EN_REVISION
  ) {
    return true;
  }
  else {
    return false;
  }
});

const viewObserve = computed(() => {
  if(
    program.value?.state === ProgramState.OBSERVADO ||
    program.value?.state === ProgramState.CORREGIDO
  ) {
    return true;
  }
  else {
    return false;
  }
})


// Form Course
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm({
  initialValues: {
    observation: '',
  },
  validationSchema: toTypedSchema(
    yup.object({
      observation: yup.string().optional(),
      state: yup
      .string()
      .oneOf(Object.values(ProgramState) as string[])
      .required(),
    }),
  )
});

const [observation, observationProps] = defineField('observation', {
  validateOnModelUpdate: false,
});

// ApproveDialog
const approveDialog = ref(false);
const sendApproveDialog = async () => {
  let newProgramState;
  if (program.value?.state === ProgramState.PENDIENTE) {
    newProgramState = ProgramState.EN_REVISION;
  }
  else if (program.value?.state === ProgramState.OBSERVADO) {
    newProgramState = ProgramState.CORREGIDO;
  }
  await programStateService.updateProgramSchool(programId as unknown as number,
    {
      state: newProgramState as ProgramState,
    }
  );
  approveDialog.value = false;
}

// ObserveDialog
const observeDialog = ref(false);
const sendObserveDialog = async () => {
  await programStateService.updateProgramSchool(programId as unknown as number,
    {
      state: ProgramState.OBSERVADO,
      observation: observation.value
    }
  );
  observeDialog.value = false;
}

// ViewObserveDialog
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
    <Divider v-if="sendState" />
    <div class="flex flex-col gap-4 mt-8" v-if="sendState">
      <Button label="Aprobar" severity="success" rounded @click="approveDialog = true" />
      <Button label="Observar" severity="danger" rounded @click="observeDialog = true" />
    </div>
    <Divider v-if="viewObserve" />
    <div class="flex flex-col gap-4 mt-8" >
      <Button label=">> Ver Observacion" severity="warn" rounded
        @click="viewObserveDialog = true"
        outlined v-if="viewObserve"
      />
    </div>
  </div>
  <!-- ApproveDialog -->
  <Dialog v-model:visible="approveDialog" :style="{ width: '450px' }" header="Aprobar" :modal="true">
    <div class="flex items-center gap-4">
      <i class="pi pi-exclamation-triangle !text-3xl" />
      Esta seguro que desea aprobar el programa?
    </div>
    <template #footer>
      <Button label="No" icon="pi pi-times" text @click="approveDialog = false" />
      <Button label="Yes" icon="pi pi-check" @click="sendApproveDialog" />
    </template>
  </Dialog>
  <!-- ObserveDialog -->
  <Dialog v-model:visible="observeDialog" :style="{ width: '840px' }" header="Observar" :modal="true">
    <Editor editorStyle="height: 420px" v-model="observation"
      v-bind="observationProps" autofocus >
      <template v-slot:toolbar>
        <span class="ql-formats">
          <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
          <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
          <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
          <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
          <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
        </span>
      </template>
    </Editor>
    <template #footer>
      <Button label="No" icon="pi pi-times" text @click="observeDialog = false" />
      <Button label="Yes" icon="pi pi-check" @click="sendObserveDialog" />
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
