import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5001/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Registration failed"
        );
      }

      /*
      ========================================
      REGISTRATION SUCCESS
      ========================================
      */

      setSuccess(
        "Account created successfully! Redirecting to login..."
      );

      /*
      Clear old login data
      */

      localStorage.removeItem("token");
      localStorage.removeItem("user");


      /*
      Redirect to login
      */

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-page">

      {/* LEFT SIDE */}

      <div className="auth-brand">

        <div className="auth-brand-content">

          <div className="auth-logo">
            💰 Expense<span>Flow</span>
          </div>

          <h1>
            Start managing
            <br />
            your money smarter.
          </h1>

          <p>
            Create your ExpenseFlow account and
            take control of your everyday spending.
          </p>

          <div className="auth-features">

            <div>
              ✓ Track every expense
            </div>

            <div>
              ✓ Understand your spending
            </div>

            <div>
              ✓ Keep your data secure
            </div>

          </div>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="auth-form-section">

        <div className="auth-form-container">

          <div className="mobile-logo">
            💰 Expense<span>Flow</span>
          </div>


          <div className="auth-heading">

            <h2>
              Create an account
            </h2>

            <p>
              Start tracking your expenses today.
            </p>

          </div>


          <form onSubmit={handleRegister}>

            {/* NAME */}

            <div className="auth-input-group">

              <label>
                Full name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>


            {/* EMAIL */}

            <div className="auth-input-group">

              <label>
                Email address
              </label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>


            {/* PASSWORD */}

            <div className="auth-input-group">

              <label>
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />

            </div>


            {/* ERROR */}

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}


            {/* SUCCESS */}

            {success && (
              <div className="auth-success">
                {success}
              </div>
            )}


            {/* REGISTER */}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Creating account..."
                : "Create Account"}
            </button>

          </form>


          <div className="auth-divider">
            <span>
              Already have an account?
            </span>
          </div>


          <Link
            to="/login"
            className="auth-secondary-button"
          >
            Sign in
          </Link>


          <p className="auth-footer">
            Your financial data is protected and secure.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;