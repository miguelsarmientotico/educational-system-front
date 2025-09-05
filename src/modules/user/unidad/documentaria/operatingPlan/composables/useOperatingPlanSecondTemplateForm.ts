import { useForm } from 'vee-validate';
import { ref } from 'vue';
import { operatingPlanSecondTemplateSchema } from '../operatingPlanSecondTemplate-schemas/operatingPlanSecondTemplateSchema';
import { initialOperatingPlanSecondTemplateValues } from '../operatingPlanSecondTemplate-schemas/initialOperatingPlanSecondTemplateValues';
import { useOperatingPlanSecondTemplateService } from '@/core/services/operatingPlanSecondTemplate-service';
import type { OperatingPlanSecondTemplate } from '@/core/models/OperatingPlanSecondTemplate';

export type SaveFieldCallback = (
  fieldName: string,
  success: boolean,
  error?: Error,
) => void;

export const useOperatingPlanSecondTemplateForm = () => {
  const operatingPlanSecondTemplateService = useOperatingPlanSecondTemplateService();

  //state
  const {
    setValues,
    isSubmitting,
    defineField,
    errors,
    values,
    meta,
    validateField
  } = useForm<OperatingPlanSecondTemplate>({
    initialValues: initialOperatingPlanSecondTemplateValues,
    validationSchema: operatingPlanSecondTemplateSchema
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
      const updatedData = await operatingPlanSecondTemplateService.updateField(
        operatingPlanId,
        fieldName,
        value
      );
      setValues({ [fieldName]: updatedData[fieldName as keyof OperatingPlanSecondTemplate] });
      callback?.(fieldName, true, undefined);
      return updatedData;
    } catch (err) {
      callback?.(fieldName, false, err as Error);
      throw err;
    }
  };

  const loadOperatingPlanSecondTemplateData = async (operatingPlanId: number) => {
    try {
      const data = await operatingPlanSecondTemplateService.getOperatingPlanSecondTemplateByOperatinPlanId(operatingPlanId);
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
    loadOperatingPlanSecondTemplateData,
    createFieldWithAutoSave
  };
};
