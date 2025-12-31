import { useState } from "react";
import "./App.css";

import { FormContext } from "./Providers/context";
import SignUp from "./signUp";

function App() {
  const [formValues, setFormValues] = useState({
    email: "",
    pwd: "",
    address: "",
    age: "",
    phone: "",
    country: "",
  });
  return (
    <>
      <FormContext.Provider value={{ formValues, setFormValues }}>
        <SignUp />
      </FormContext.Provider>
    </>
  );
}

export default App;
