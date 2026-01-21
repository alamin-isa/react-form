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
    gender: "",
    country: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: "",
    gender: "",
    country: "",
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

      case "gender":
        if (!value) error = "Please select your gender";
        break;

      case "country":
        if (!value) error = "Please select your country";
        break;
    }
    return error;
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldValue = type === "checkbox" ? checked : value;
    const error = validateField(name, fieldValue);
    setErrors({ ...errors, [name]: error });
  };
  // const handleSignup = (e) => {
  //   e.preventDefault();

  //   console.log("formData", formData);
  //   alert("Successful");
  // };
  const handleSignup = (e) => {
    e.preventDefault();

    let hasError = false;
    let newErrors = {};
    Object.keys(formData).forEach((field, index) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        hasError = true;
      }
    });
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
    if (!hasError) {
      console.log("formData", formData);
      alert("Signup Successful");
    }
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
          onBlur={handleBlur}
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
          onBlur={handleBlur}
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
          onBlur={handleBlur}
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
          onBlur={handleBlur}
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
          onBlur={handleBlur}
        />
        {errors.agreeTerms && (
          <p style={{ color: "red" }}>{errors.agreeTerms}</p>
        )}
        <br />
        <label>Gender:</label>
        <br />
        <input
          type="radio"
          name="gender"
          value="male"
          checked={formData.gender === "male"}
          onChange={handleInputChange}
          onBlur={handleBlur}
        />{" "}
        Male
        <br />
        <input
          type="radio"
          name="gender"
          value="female"
          checked={formData.gender === "female"}
          onChange={handleInputChange}
          onBlur={handleBlur}
        />{" "}
        Female
        <br />
        {errors.gender && <p style={{ color: "red" }}>{errors.gender}</p>}
        <br />
        <label>Country:</label>
        <br />
        <select
          name="country"
          value={formData.country}
          onChange={handleInputChange}
          onBlur={handleBlur}
        >
          <option value="">Select Country</option>
          <option value="usa">USA</option>
          <option value="canada">Canada</option>
          <option value="uk">UK</option>
          <option value="india">India</option>
          <option value="australia">Australia</option>
        </select>
        {errors.country && <p style={{ color: "red" }}>{errors.country}</p>}
        <br />
        <br />
        {/* disabled={!name || !email || !password || !confirmPassword} */}
        <button>Submit</button>
      </form>
    </div>
  );
};

export default SignupForm;
