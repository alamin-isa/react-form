import React, { useState } from "react";

const SignupForm = () => {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  // const [confirmPassword, setComfirmPassword] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: "",
  });

  const handleInputChange = (e) => {
    // console.log(e.target);
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (value.length < 3) error = "Name must be at least 3 characters";
        break;

      case "email":
        if (!value.includes("@")) error = "Enter a valid email";
        break;

      case "password":
        if (value.length < 6) error = "Password must be at least 6 characters";
        break;

      case "confirmPassword":
        if (value !== formData.password) error = "Passwords do not match";
        break;

      case "agreeTerms":
        if (!value) error = "You must agree to the terms";
        break;
    }
    return error;
  };

  // const handleSignup = (e) => {
  //   e.preventDefault();

  //   console.log("formData", formData);
  //   alert("Successful");
  // };
  const handleSignup = (e) => {
    e.preventDefault();

    validateField(field, formData[field]);
    let newErrors = {};
    Object.keys(formData);
    // [name, email, password, confirmPassword, agreeTerms]

    // if (formData.name.trim().length < 3) {
    //   newErrors.name = "Name must be at least 3 characters";
    // }

    // if (!formData.email.includes("@")) {
    //   newErrors.email = "Enter a valid email address";
    // }

    // if (formData.password.length < 6) {
    //   newErrors.password = "Password must be at least 6 characters";
    // }

    // if (formData.password !== formData.confirmPassword) {
    //   newErrors.confirmPassword = "Passwords do not match";
    // }

    // if (!formData.agreeTerms) {
    //   newErrors.agreeTerms = "You must agree to the terms";
    // }
    // console.log(newErrors);
    setErrors(newErrors);

    console.log("formData", formData);
  };

  return (
    <div>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Enter your name"
        />
        {/* {errors.name && <p>Name must contain three or more characters</p>} */}
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        <br />
        <br />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email"
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

        <br />
        <br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Password"
        />

        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        <br />
        <br />
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="Confirm password"
        />

        {errors.confirmPassword && (
          <p style={{ color: "red" }}>{errors.confirmPassword}</p>
        )}
        <br />
        <br />

        <input
          type="checkbox"
          name="agreeTerms"
          onChange={handleInputChange}
          checked={formData.agreeTerms}
        />

        {errors.agreeTerms && (
          <p style={{ color: "red" }}>{errors.agreeTerms}</p>
        )}

        {/* disabled={!name || !email || !password || !confirmPassword} */}
        <button>Submit</button>
      </form>
    </div>
  );
};

export default SignupForm;
