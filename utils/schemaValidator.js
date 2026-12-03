const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv({ allErrors: true }); // report all errors, not just the first
addFormats(ajv);

function validateSchema(schema, data) {
  const validate = ajv.compile(schema);
  const valid = validate(data);
  return {
    valid,
    errors: valid ? null : ajv.errorsText(validate.errors, { separator: '\n' }),
  };
}

module.exports = { validateSchema };