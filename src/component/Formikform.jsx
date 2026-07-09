import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Formikform = () => {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      age: "",
      password: "",
      confirmPassword: "",
      gender: "",
      terms: false,
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, "Must be at least 3 characters")
        .max(50, "Must be 50 characters or less")
        .required("Full name is required"),

      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
        .required("Phone number is required"),

      age: Yup.number()
        .typeError("Age must be a number")
        .min(18, "You must be at least 18 years old")
        .max(100, "Enter a valid age")
        .required("Age is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/[A-Z]/, "Must contain at least one uppercase letter")
        .matches(/[0-9]/, "Must contain at least one number")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Please confirm your password"),

      gender: Yup.string().required("Please select a gender"),

      terms: Yup.boolean().oneOf([true], "You must accept the terms"),
    }),
    onSubmit: (values, { resetForm }) => {
      console.log("Form Data Submitted:", values);
      alert("Registration successful!");
      resetForm();
    },
  });

  return (
    <div style={styles.container}>
      <h2>Registration Form</h2>
      <form onSubmit={formik.handleSubmit} style={styles.form}>
        {/* Full Name */}
        <div style={styles.field}>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.fullName}
            style={styles.input}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <p style={styles.error}>{formik.errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div style={styles.field}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            style={styles.input}
          />
          {formik.touched.email && formik.errors.email && (
            <p style={styles.error}>{formik.errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div style={styles.field}>
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phone}
            style={styles.input}
          />
          {formik.touched.phone && formik.errors.phone && (
            <p style={styles.error}>{formik.errors.phone}</p>
          )}
        </div>

        {/* Age */}
        <div style={styles.field}>
          <label>Age</label>
          <input
            type="text"
            name="age"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.age}
            style={styles.input}
          />
          {formik.touched.age && formik.errors.age && (
            <p style={styles.error}>{formik.errors.age}</p>
          )}
        </div>

        {/* Password */}
        <div style={styles.field}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            style={styles.input}
          />
          {formik.touched.password && formik.errors.password && (
            <p style={styles.error}>{formik.errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div style={styles.field}>
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
            style={styles.input}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <p style={styles.error}>{formik.errors.confirmPassword}</p>
          )}
        </div>

        {/* Gender */}
        <div style={styles.field}>
          <label>Gender</label>
          <select
            name="gender"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.gender}
            style={styles.input}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {formik.touched.gender && formik.errors.gender && (
            <p style={styles.error}>{formik.errors.gender}</p>
          )}
        </div>

        {/* Terms */}
        <div style={styles.field}>
          <label>
            <input
              type="checkbox"
              name="terms"
              onChange={formik.handleChange}
              checked={formik.values.terms}
            />{" "}
            I accept the terms and conditions
          </label>
          {formik.touched.terms && formik.errors.terms && (
            <p style={styles.error}>{formik.errors.terms}</p>
          )}
        </div>

        <button type="submit" style={styles.button}>
          Register
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  error: {
    color: "red",
    fontSize: "12px",
    margin: "2px 0 0",
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Formikform;