import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import FormField from "../../components/FormField";
import { saveSession, signup } from "../api/auth";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!form.name || !form.email || !form.password) {
        throw new Error("Please fill in all required fields.");
      }

      if (form.password.length < 8) {
        throw new Error("Password must be at least 8 characters.");
      }

      if (form.password !== form.confirmPassword) {
        throw new Error("Passwords do not match.");
      }

      const data = await signup({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      saveSession({ token: data.token, user: data.user });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Register to start analyzing COVID-19 data."
      footerText="Already have an account?"
      footerLinkText="Sign in"
      footerLinkTo="/login"
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {error ? <div className="auth-alert">{error}</div> : null}

        <FormField
          id="name"
          label="Full name"
          name="name"
          placeholder="Jane Doe"
          value={form.name}
          onChange={handleChange}
          required
          autoComplete="name"
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />

        <FormField
          id="password"
          label="Password"
          type="password"
          name="password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="new-password"
          hint="Use 8+ characters with letters and numbers."
        />

        <FormField
          id="confirmPassword"
          label="Confirm password"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          autoComplete="new-password"
        />

        <label className="checkbox checkbox--block">
          <input type="checkbox" name="terms" required />
          <span>I agree to the terms of service and privacy policy</span>
        </label>

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}
