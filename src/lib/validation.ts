import * as Joi from 'joi';

export const validateUser = (user) => {
  const schema = Joi.object({
    name: Joi.string().max(100).required(),
    email: Joi.string().email().required(),
    password_hash: Joi.string().required(),
    role: Joi.string().valid('admin', 'user').required()
  });
  const { error } = schema.validate(user);
  if (error) throw new Error('Invalid user data: ' + error.message);
};

// Define similar validation functions for projects, reports, tasks, media
