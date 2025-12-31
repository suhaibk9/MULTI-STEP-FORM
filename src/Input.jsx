import { useContext, forwardRef, useImperativeHandle } from "react";
import { FormContext } from "./Providers/context";
import { useRef } from "react";
const Input = forwardRef(({ type, id, name, onBlur }, ref) => {
  const { formValues, setFormValues } = useContext(FormContext);
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => {
    return {
      focus: () => {
        return inputRef.current.focus();
      },
    };
  });
  return (
    <input
      ref={inputRef}
      type={type}
      name={name}
      id={id}
      value={formValues[name]}
      onChange={(e) =>
        setFormValues((prev) => ({ ...prev, [name]: e.target.value }))
      }
      onBlur={onBlur}
    />
  );
});

export default Input;
