import Joi from "joi";

class User {
  constructor(id, email, firstName, lastName, password, isAdmin = false, securityQuestions = []) {
    this.id = id;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
    this.password = password;
    this.isAdmin = isAdmin;
    this.securityQuestions = securityQuestions;
  }

  // Basic field validation (excluding password complexity)
  validateSignup() {
    const schema = Joi.object({
      email: Joi.string().email().required(),
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
      password: Joi.string().required() // only required here, complexity handled separately
    });

    const basicValidation = schema.validate({
      email: this.email,
      password: this.password,
      firstName: this.firstName,
      lastName: this.lastName
    });

    if (basicValidation.error) return basicValidation;

    // Password length check
    if (this.password.length < 8) {
      return { error: { details: [{ message: 'Password must be at least 8 characters in length' }] } };
    }

    // Password complexity check
    const complexityRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>])/;
    if (!complexityRegex.test(this.password)) {
      return { error: { details: [{ message: 'Password must contain at least one lowercase, one uppercase, one number, and one special character' }] } };
    }

    return { error: null };
  }

  validateLogin() {
    const schema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().required(),
    });

    return schema.validate({
      email: this.email,
      password: this.password,
    });
  }

  validateId() {
    const schema = Joi.object({
      id: Joi.string().uuid().required(),
    });

    const validate = schema.validate({ id: this.id });
    if (validate.error) return validate.error.details[0].message;
  }
}

export default User;
