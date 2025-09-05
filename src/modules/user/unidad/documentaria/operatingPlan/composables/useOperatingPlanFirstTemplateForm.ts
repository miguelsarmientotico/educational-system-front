import { useForm } from 'vee-validate';
import { ref } from 'vue';
import { operatingPlanFirstTemplateSchema } from '../operatingPlanFirstTemplate-schemas/operatingPlanFirstTemplateSchema';
import { initialOperatingPlanFirstTemplateValues } from '../operatingPlanFirstTemplate-schemas/initialOperatingPlanFirstTemplateValues';
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import type { OperatingPlanFirstTemplate } from '@/core/models/OperatingPlanFirstTemplate';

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
        const value = values[fieldName];
        console.log(value);
        isSubmitting.value = true;
        const { valid } = await validateField(fieldName);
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
      const updatedData = await operatingPlanFirstTemplateService.updateField(
        operatingPlanId,
        fieldName,
        value
      );
      setValues({ [fieldName]: updatedData[fieldName as keyof OperatingPlanFirstTemplate] });
      callback?.(fieldName, true, undefined);
      return updatedData;
    } catch (err) {
      callback?.(fieldName, false, err as Error);
      throw err;
    }
  };

  const loadOperatingPlanFirstTemplateData = async (operatingPlanId: number) => {
    try {
      const data = await operatingPlanFirstTemplateService.getOperatingPlanFirstTemplateByOperatinPlanId(operatingPlanId);
      setValues(data);
      return data;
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
