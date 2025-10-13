import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);

  const { register, loading, error, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/expenses");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      await register({ username, email, password });
    } catch {
      setMessage("Registration failed. Please try again.");
    }
  };

  return (
    <div className="page flex items-center justify-center min-h-screen">
      <div className="expense-form max-w-md w-full">
        <h3 className="form-title">Register Account</h3>
        {message && <div className="error-message mb-4">{message}</div>}
        {error && <div className="error-message mb-4">{error}</div>}
        {loading && <p className="muted mb-4">Registering...</p>}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field md:col-span-2">
            <label className="label">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Choose a username"
              className="input"
            />
          </div>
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
              placeholder="Create a password"
              className="input"
            />
          </div>
          <div className="form-field md:col-span-2">
            <label className="label">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Confirm your password"
              className="input"
            />
          </div>
          <div className="btn-row md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-block"
            >
              Register
            </button>
          </div>
        </form>

        <p className="muted mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
