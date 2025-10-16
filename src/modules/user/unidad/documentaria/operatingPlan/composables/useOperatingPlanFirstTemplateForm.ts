import { useForm } from 'vee-validate';
import { ref } from 'vue';
import { operatingPlanFirstTemplateSchema } from '../operatingPlanFirstTemplate-schemas/operatingPlanFirstTemplateSchema';
import { initialOperatingPlanFirstTemplateValues } from '../operatingPlanFirstTemplate-schemas/initialOperatingPlanFirstTemplateValues';
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import type { OperatingPlanFirstTemplate } from '@/core/models/OperatingPlanFirstTemplate';
import * as _ from "lodash";

export type SaveFieldCallback = (
  fieldName: string,
  success: boolean,
  error?: Error,
) => void;

export const useOperatingPlanFirstTemplateForm = () => {
  const operatingPlanFirstTemplateService = useOperatingPlanFirstTemplateService();

  //state
  const {
    setValues,
    isSubmitting,
    defineField,
    errors,
    values,
    meta,
    validateField
  } = useForm<OperatingPlanFirstTemplate>({
    initialValues: initialOperatingPlanFirstTemplateValues,
    validationSchema: operatingPlanFirstTemplateSchema
  });

  // Create Fields
  const createFieldWithAutoSave = (
    fieldName: any,
    operatingPlanId: number,
    callback?: SaveFieldCallback,
  ) => {
    const [field, fieldProps] = defineField(fieldName, {
      validateOnModelUpdate: false,
    });
    const isSubmitting = ref<boolean>(false);
    const updateWithValidation = async () => {
      try {
        const value = _.cloneDeep(values[fieldName]);
        isSubmitting.value = true;
        const { valid, errors } = await validateField(fieldName);
        console.log(errors);
        if (valid) {
          callback?.(fieldName, true, undefined);
          await updateField(fieldName, value, operatingPlanId, callback);
        } else {
          callback?.(fieldName, false, undefined);
        }
      } catch (error) {
        callback?.(fieldName, false, error as Error);
      } finally {
        isSubmitting.value = false;
      }
    };
    return {
      field,
      fieldProps,
      isSubmitting,
      updateWithValidation,
    };
  };

  // Update fields
  const updateField = async (
    fieldName: string,
    value: any,
    operatingPlanId: number,
    callback?: SaveFieldCallback,
  ) => {
    try {
      await operatingPlanFirstTemplateService.updateField(
        operatingPlanId,
        fieldName,
        value
      );
      setValues({
        ...operatingPlanFirstTemplateService.operatingPlanFirstTemplate,
        [fieldName]: value,
      });
      callback?.(fieldName, true, undefined);
    } catch (err) {
      callback?.(fieldName, false, err as Error);
      throw err;
    }
  };

  const loadOperatingPlanFirstTemplateData = async (operatingPlanId: number) => {
    try {
      await operatingPlanFirstTemplateService.getOperatingPlanFirstTemplateByOperatinPlanId(operatingPlanId);
      setValues({
        ...operatingPlanFirstTemplateService.operatingPlanFirstTemplate,
      });
    } catch (err) {
      throw err;
    }
  };

  return {
    // Estado
    values,
    errors,
    meta,
    isSubmitting,
    loadOperatingPlanFirstTemplateData,
    createFieldWithAutoSave
  };
};
