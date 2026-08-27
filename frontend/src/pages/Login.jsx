import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5001/api/auth/login",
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
          data.error || "Login failed"
        );
      }


      /* CLEAR OLD LOGIN */

      localStorage.removeItem("token");
      localStorage.removeItem("user");


      /* SAVE NEW LOGIN */

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );


      /* GO TO DASHBOARD */

      navigate("/dashboard");

    } catch (err) {
      console.error("Login error:", err);

      setError(err.message);

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-page">

      {/* LEFT */}

      <div className="auth-brand">

        <div className="auth-brand-content">

          <div className="auth-logo">
            💰 Expense<span>Flow</span>
          </div>

          <h1>
            Take control of
            <br />
            your finances.
          </h1>

          <p>
            Track your expenses, understand your spending,
            and make smarter financial decisions.
          </p>

          <div className="auth-features">

            <div>
              ✓ Simple expense tracking
            </div>

            <div>
              ✓ Smart spending insights
            </div>

            <div>
              ✓ Secure and private
            </div>

          </div>

        </div>

      </div>


      {/* RIGHT */}

      <div className="auth-form-section">

        <div className="auth-form-container">

          <div className="mobile-logo">
            💰 Expense<span>Flow</span>
          </div>


          <div className="auth-heading">

            <h2>
              Welcome back
            </h2>

            <p>
              Sign in to continue managing your expenses.
            </p>

          </div>


          <form onSubmit={handleLogin}>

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


            <div className="auth-input-group">

              <div className="password-label">

                <label>
                  Password
                </label>

                <span>
                  Forgot password?
                </span>

              </div>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

            </div>


            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}


            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Signing in..."
                : "Sign In"}
            </button>

          </form>


          <div className="auth-divider">
            <span>
              New to ExpenseFlow?
            </span>
          </div>


          <Link
            to="/register"
            className="auth-secondary-button"
          >
            Create an account
          </Link>


          <p className="auth-footer">
            Your financial data is protected and secure.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;