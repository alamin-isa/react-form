import { useRef, useState } from "react";

const Uncontrolled = () => {
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const confirmInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(nameInputRef.current.value);
    console.log(emailInputRef.current.value);
    console.log(passwordInputRef.current.value);
    console.log(confirmInputRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="Name">Name:</label>
      <input type="Name" ref={nameInputRef} />

      <label htmlFor="Email">Email:</label>
      <input type="Email" ref={emailInputRef} />

      <label htmlFor="Password">Password:</label>
      <input type="Password" ref={passwordInputRef} />

      <label htmlFor="Password">Confirm Password:</label>
      <input type="Password" ref={confirmInputRef} />

      <button>Submit</button>
    </form>
  );
};

export default Uncontrolled;
