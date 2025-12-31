export const validatePwd = (formValues) => {
  const regex = /^(?=.*[A-Za-z])(?=.*\d).{2,}$/;
  return regex.test(formValues.pwd);
};

export const validateEmail = (formValues) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(formValues.email);
};
