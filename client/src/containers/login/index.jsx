import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  AuthBox1,
  AuthContainer1,
  AuthTitle1,
  AuthInput1,
  AuthButton1,
  AuthSwitch1
} from "./styled";

export const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.post(
        "http://localhost:3001/user/login",
        form
      );

      console.log("LOGIN SUCCESS:", res.data);

      // save token (important)
      localStorage.setItem("token", res.data.token);

      navigate("/");

    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthBox1>
      <AuthContainer1>
        <AuthTitle1>Login</AuthTitle1>

        <AuthInput1
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <AuthInput1
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>
            {error}
          </p>
        )}

        <AuthButton1 onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </AuthButton1>

        <AuthSwitch1 to="/register">
          Don't have an account? Register
        </AuthSwitch1>
      </AuthContainer1>
    </AuthBox1>
  );
};