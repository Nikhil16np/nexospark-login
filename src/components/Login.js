import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authSlice";
import nexosparkImage from "../assets/nexospark.png";

const Login = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    agree: false,
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const validate = () => {
    let errors = {};

    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Invalid email format";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Minimum 6 characters required";
    }

    if (!formData.agree) {
      errors.agree = "You must agree to terms and conditions";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      dispatch(loginUser(formData));
      setLoginSuccess(true); // Show success only after clicking login
    }
  };

  return (
    <div style={styles.container}>
      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h1 style={styles.logo}>NexoSpark</h1>
        <h2>Welcome to NexoSpark Pvt Ltd</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            onChange={handleChange}
            style={styles.input}
          />
          {validationErrors.email && (
            <p style={styles.error}>{validationErrors.email}</p>
          )}

          {/* PASSWORD WITH EYE */}
          <div style={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              style={styles.passwordInput}
            />
            <span
              style={styles.eye}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>
          {validationErrors.password && (
            <p style={styles.error}>{validationErrors.password}</p>
          )}

          <div style={styles.checkboxContainer}>
            <input
              type="checkbox"
              name="agree"
              onChange={handleChange}
            />
            <label style={{ marginLeft: "8px" }}>
              I agree with terms and conditions
            </label>
          </div>
          {validationErrors.agree && (
            <p style={styles.error}>{validationErrors.agree}</p>
          )}

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "white";
              e.target.style.color = "#007bff";
              e.target.style.border = "1px solid #007bff";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "#007bff";
              e.target.style.color = "white";
              e.target.style.border = "none";
            }}
          >
            {loading ? "Logging In..." : "Log In"}
          </button>

          {loginSuccess && (
            <p style={styles.success}>Login Successful</p>
          )}
        </form>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div style={styles.right}>
        <img src={nexosparkImage} alt="NexoSpark" style={styles.image} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    height: "100vh",
  },
  left: {
    flex: 1,
    padding: "60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  right: {
    flex: 1,
    backgroundColor: "#f4f8fc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "60%",
  },
  logo: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#007bff",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginTop: "30px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  passwordContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  passwordInput: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    width: "100%",
  },
  eye: {
    position: "absolute",
    right: "10px",
    cursor: "pointer",
  },
  button: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
    transition: "0.3s ease",
    borderRadius: "5px",
  },
  checkboxContainer: {
    display: "flex",
    alignItems: "center",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
  success: {
    color: "green",
    marginTop: "10px",
  },
};

export default Login;