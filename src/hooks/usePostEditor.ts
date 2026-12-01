import { useCallback, useMemo, useRef, useState } from 'react';

import type { PostFormErrors, PostFormValues } from '@/utils/postValidation';
import { validatePostForm } from '@/utils/postValidation';

export function usePostEditor(initialValues: PostFormValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<PostFormErrors>({});
  const pristineValues = useRef(JSON.stringify(initialValues));

  const updateField = useCallback(<Key extends keyof PostFormValues>(field: Key, value: PostFormValues[Key]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  }, []);

  const replaceValues = useCallback((nextValues: PostFormValues, markPristine = false) => {
    setValues(nextValues);
    setErrors({});
    if (markPristine) {
      pristineValues.current = JSON.stringify(nextValues);
    }
  }, []);

  const validate = useCallback(() => {
    const nextErrors = validatePostForm(values);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }, [values]);

  const isDirty = useMemo(() => JSON.stringify(values) !== pristineValues.current, [values]);

  return { values, errors, updateField, replaceValues, validate, isDirty };
}
