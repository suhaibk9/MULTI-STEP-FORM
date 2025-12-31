import { useRef, useContext, useState } from "react";
import { validatePwd, validateEmail } from "./validation";
import Input from "./Input";
import { FormContext } from "./Providers/context";

const SignUp = () => {
  const { formValues } = useContext(FormContext);
  const formRef = useRef(null);
  const emailRef = useRef(null);
  const pwdRef = useRef(null);
  const [touched, setTouched] = useState({ email: false, pwd: false });
  const [step, setStep] = useState(0);

  const canProceed = () => {
    if (step === 0) {
      return formValues.email && formValues.pwd && validateEmail(formValues) && validatePwd(formValues);
    }
    if (step === 1) {
      return formValues.address && formValues.age;
    }
    if (step === 2) {
      return formValues.phone && formValues.country;
    }
    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateEmail(formValues)) {
      emailRef.current.focus();
      return;
    }

    if (!validatePwd(formValues)) {
      pwdRef.current.focus();
      return;
    }

    console.log("Form submitted with values:", formValues);
  };

  return (
    <div>
      <h1>Sign Up Form</h1>
      {step === 0 ? (
        <div className="form-wrapper">
          <form onSubmit={handleSubmit} ref={formRef}>
            <div className="email-wrapper">
              <label htmlFor="email">Email</label>
              <Input
                ref={emailRef}
                type="text"
                id="email"
                name="email"
                value={formValues.email}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              />
              {touched.email &&
                emailRef.current?.value &&
                !validateEmail(formValues) && (
                  <p>Please enter a valid email address.</p>
                )}
            </div>

            <div className="password-wrapper">
              <label htmlFor="password">Password</label>
              <Input
                ref={pwdRef}
                type="password"
                id="pwd"
                name="pwd"
                value={formValues.pwd}
                onBlur={() => setTouched((prev) => ({ ...prev, pwd: true }))}
              />
              {touched.pwd &&
                pwdRef.current?.value &&
                !validatePwd(formValues) && (
                  <p>
                    Password must be at least 2 characters long and contain at
                    least one letter and one number.
                  </p>
                )}
            </div>
          </form>
        </div>
      ) : null}
      {step === 1 ? (
        <div className="form-wrapper">
          <form onSubmit={handleSubmit} ref={formRef}>
            <div className="email-wrapper">
              <label htmlFor="address">Address</label>
              <Input
                type="text"
                id="address"
                name="address"
                value={formValues.address}
              />
            </div>

            <div className="password-wrapper">
              <label htmlFor="age">Age</label>
              <Input type="number" id="age" name="age" value={formValues.age} />
            </div>
          </form>
        </div>
      ) : null}
      {step === 2 ? (
        <div className="form-wrapper">
          <form onSubmit={handleSubmit} ref={formRef}>
            <div className="email-wrapper">
              <label htmlFor="phone">Phone Number</label>
              <Input
                type="text"
                id="phone"
                name="phone"
                value={formValues.phone}
              />
            </div>

            <div className="password-wrapper">
              <label htmlFor="country">Country</label>
              <Input
                type="text"
                id="country"
                name="country"
                value={formValues.country}
              />
            </div>
            <input type="submit" />
          </form>
        </div>
      ) : null}
      {step < 2 && (
        <button
          disabled={!canProceed()}
          onClick={() => {
            if (step < 2) setStep(step + 1);
          }}
        >
          Next Step
        </button>
      )}
      {step > 0 && (
        <button
          onClick={() => {
            if (step > 0) setStep(step - 1);
          }}
        >
          Previous Step
        </button>
      )}
    </div>
  );
};

export default SignUp;
