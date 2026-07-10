import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth-context";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const { login, signUp } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    setAuthError("");

    if (mode === "signup") {
      const result = signUp(data.email, data.password);
      if (!result.ok) {
        setAuthError(result.message);
        return;
      }
    } else {
      const user = login(data.email, data.password);
      if (!user) {
        setAuthError("Invalid email or password");
        return;
      }
    }

    navigate("/");
  }

  return (
    <main className="page">
      <div className="container">
        <section className="auth-container">
          <h1 className="page-title">
            {mode === "signup" ? "Sign Up" : "Login"}
          </h1>
          <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            {authError ? <p className="form-error">{authError}</p> : null}
            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                className="form-input"
                type="email"
                id="email"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <span className="form-error">{errors.email.message}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                className="form-input"
                type="password"
                id="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Password must be at least 4 characters long",
                  },
                })}
              />
              {errors.password && (
                <span className="form-error">{errors.password.message}</span>
              )}
            </div>
            <button type="submit" className="btn btn-primary btn-large">
              {mode === "signup" ? "Sign Up" : "Login"}
            </button>
          </form>
          <div className="auth-switch">
            {mode === "signup" ? (
              <p>
                Already have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => {
                    setAuthError("");
                    setMode("login");
                  }}
                >
                  Login
                </span>
              </p>
            ) : (
              <p>
                Don`t have an account?{" "}
                <span
                  className="auth-link"
                  onClick={() => {
                    setAuthError("");
                    setMode("signup");
                  }}
                >
                  Sign up
                </span>
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
