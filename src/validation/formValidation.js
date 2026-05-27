import * as Yup from 'yup';

export const buildFormValidationSchema = (schema) => {
  if (!schema || !Array.isArray(schema.fields)) {
    return Yup.object().shape({});
  }

  const validationFields = {};

  schema.fields.forEach((field) => {
    let validator;
    if (field.type === 'number') {
      validator = Yup.number().typeError(`${field.label} must be a number`);
    } else if (field.type === 'checkbox') {
      validator = Yup.boolean();
    } else {
      validator = Yup.string();
    }

    if (field.validation?.required) {
      if (field.type === 'checkbox') {
        validator = validator.oneOf([true], `${field.label} must be verified to proceed`);
      } else {
        validator = validator.required(`${field.label} is required`);
      }
    }

    if (field.validation?.min && field.type === 'string') {
      validator = validator.min(field.validation.min, `${field.label} must be at least ${field.validation.min} characters`);
    }

    if (field.validation?.email) {
      validator = validator.email('Invalid email address formatting pattern');
    }

    if (field.validation?.matches) {
      validator = validator.matches(
        new RegExp(field.validation.matches), 
        `Invalid ${field.label} format requirements`
      );
    }

    validationFields[field.id] = validator;
  });

  return Yup.object().shape(validationFields);
};