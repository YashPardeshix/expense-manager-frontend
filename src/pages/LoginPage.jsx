import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);

  const { login, loading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/expenses");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    try {
      await login({ email, password });
    } catch {
      setMessage("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="page flex items-center justify-center min-h-screen">
      <div className="expense-form max-w-md w-full">
        <h3 className="form-title">Login to Your Account</h3>
        {message && <div className="error-message mb-4">{message}</div>}
        {error && <div className="error-message mb-4">{error}</div>}
        {loading && <p className="muted mb-4">Logging in...</p>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field md:col-span-2">
            <label className="label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="input"
            />
          </div>
          <div className="form-field md:col-span-2">
            <label className="label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              className="input"
            />
          </div>
          <div className="btn-row md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-block"
            >
              Login
            </button>
          </div>
        </form>

        <p className="muted mt-4 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
