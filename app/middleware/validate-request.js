module.exports = validateRequest;

function validateRequest(req, res, next, schema) {
  const options = {
    abortEarly: false, // include all errors
    allowUnknown: true, // ignore unknown props
    stripUnknown: true, // remove unknown props
  };
  const { error, value } = schema.validate(req.body, options);
  if (error) {
    res.status(400).json({ status: 400, msg: error.message });
  } else {
    req.body = value;
    next();
  }
}
