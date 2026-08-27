import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "Food",
    description: "",
  });

  const [editingExpenseId, setEditingExpenseId] = useState(null);

  const [loadingExpenses, setLoadingExpenses] = useState(true);
  const [addingExpense, setAddingExpense] = useState(false);
  const [updatingExpense, setUpdatingExpense] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  /* ========================================
     LOAD USER
  ======================================== */

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      window.location.href = "/login";
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (err) {
      console.error("Failed to read user:", err);

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      window.location.href = "/login";
    }
  }, []);

  /* ========================================
     GET EXPENSES
  ======================================== */

  const fetchExpenses = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      setLoadingExpenses(true);

      const response = await fetch(
        import.meta.env.VITE_API_URL + "/api/expenses",
        {
          method: "GET",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to load expenses"
        );
      }

      setExpenses(data);
    } catch (err) {
      console.error("Fetch expenses error:", err);
      setError(err.message);
    } finally {
      setLoadingExpenses(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  /* ========================================
     HANDLE FORM CHANGE
  ======================================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ========================================
     ADD EXPENSE
  ======================================== */

  const handleAddExpense = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (
      !formData.amount ||
      Number(formData.amount) <= 0
    ) {
      setError("Please enter a valid amount.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      setAddingExpense(true);

      const response = await fetch(
        import.meta.env.VITE_API_URL + "/api/expenses",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            title: formData.title.trim(),
            amount: Number(formData.amount),
            category: formData.category,
            description: formData.description.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to add expense"
        );
      }

      setMessage("Expense added successfully!");

      setFormData({
        title: "",
        amount: "",
        category: "Food",
        description: "",
      });

      await fetchExpenses();

      setTimeout(() => {
        setMessage("");
      }, 2500);
    } catch (err) {
      console.error("Add expense error:", err);
      setError(err.message);
    } finally {
      setAddingExpense(false);
    }
  };

  /* ========================================
     START EDIT
  ======================================== */

  const handleEditExpense = (expense) => {
    setError("");
    setMessage("");

    setEditingExpenseId(expense._id);

    setFormData({
      title: expense.title || "",
      amount: expense.amount || "",
      category: expense.category || "Food",
      description: expense.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ========================================
     CANCEL EDIT
  ======================================== */

  const handleCancelEdit = () => {
    setEditingExpenseId(null);

    setFormData({
      title: "",
      amount: "",
      category: "Food",
      description: "",
    });

    setError("");
    setMessage("");
  };

  /* ========================================
     UPDATE EXPENSE
  ======================================== */

  const handleUpdateExpense = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!formData.title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (
      !formData.amount ||
      Number(formData.amount) <= 0
    ) {
      setError("Please enter a valid amount.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      setUpdatingExpense(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/expenses/${editingExpenseId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            title: formData.title.trim(),
            amount: Number(formData.amount),
            category: formData.category,
            description: formData.description.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to update expense"
        );
      }

      setMessage("Expense updated successfully!");

      setEditingExpenseId(null);

      setFormData({
        title: "",
        amount: "",
        category: "Food",
        description: "",
      });

      await fetchExpenses();

      setTimeout(() => {
        setMessage("");
      }, 2500);
    } catch (err) {
      console.error("Update expense error:", err);
      setError(err.message);
    } finally {
      setUpdatingExpense(false);
    }
  };

  /* ========================================
     DELETE EXPENSE
  ======================================== */

  const handleDeleteExpense = async (expenseId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/expenses/${expenseId}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to delete expense"
        );
      }

      setExpenses((currentExpenses) =>
        currentExpenses.filter(
          (expense) => expense._id !== expenseId
        )
      );

      if (editingExpenseId === expenseId) {
        handleCancelEdit();
      }

      setMessage("Expense deleted successfully!");

      setTimeout(() => {
        setMessage("");
      }, 2500);
    } catch (err) {
      console.error("Delete expense error:", err);
      setError(err.message);
    }
  };

  /* ========================================
     LOGOUT
  ======================================== */

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  /* ========================================
     CALCULATIONS
  ======================================== */

  const totalExpenses = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  const currentDate = new Date();

  const thisMonthExpenses = expenses.filter(
    (expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() ===
          currentDate.getMonth() &&
        expenseDate.getFullYear() ===
          currentDate.getFullYear()
      );
    }
  );

  const thisMonthTotal =
    thisMonthExpenses.reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

  const transactionCount = expenses.length;

  const averageExpense =
    transactionCount > 0
      ? totalExpenses / transactionCount
      : 0;

  const userName = user?.name || "User";

  /* ========================================
     RENDER
  ======================================== */

  return (
    <div className="dashboard-page">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="sidebar-logo">
          💼

          <span>
            Expense<span>Flow</span>
          </span>
        </div>

        <nav className="sidebar-nav">

          <a className="active">
            ▦
            <span>Dashboard</span>
          </a>

          <a>
            ☷
            <span>Expenses</span>
          </a>

          <a>
            ◕
            <span>Categories</span>
          </a>

          <a>
            ▥
            <span>Reports</span>
          </a>

        </nav>

      </aside>


      {/* MAIN */}

      <main className="dashboard-main">

        {/* HEADER */}

        <header className="dashboard-header">

          <div>

            <h1>
              Good evening, {userName} 👋
            </h1>

            <p>
              Here's your spending overview
            </p>

          </div>


          {/* PROFILE */}

          <div className="profile-container">

            <button
              type="button"
              className="profile"
              onClick={() =>
                setProfileOpen(!profileOpen)
              }
            >

              <div className="profile-avatar">
                {userName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <strong>
                {userName}
              </strong>

              <span
                className={
                  profileOpen
                    ? "profile-arrow open"
                    : "profile-arrow"
                }
              >
                ⌄
              </span>

            </button>


            {profileOpen && (

              <div className="profile-dropdown">

                <div className="dropdown-user">

                  <div className="dropdown-avatar">
                    {userName
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div>

                    <strong>
                      {userName}
                    </strong>

                    <small>
                      {user?.email}
                    </small>

                  </div>

                </div>


                <div className="dropdown-divider"></div>


                <button
                  type="button"
                  className="dropdown-logout"
                  onClick={handleLogout}
                >
                  <span>⇥</span>
                  Logout
                </button>

              </div>

            )}

          </div>

        </header>


        {/* STATISTICS */}

        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon green">
              ₹
            </div>

            <div>

              <p>Total Expenses</p>

              <h2>
                ₹{totalExpenses.toFixed(2)}
              </h2>

              <span>
                All time
              </span>

            </div>

            <div className="stat-arrow green-text">
              ↗
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon blue">
              🛒
            </div>

            <div>

              <p>This Month</p>

              <h2>
                ₹{thisMonthTotal.toFixed(2)}
              </h2>

              <span>
                Current month
              </span>

            </div>

            <div className="stat-arrow blue-text">
              ↗
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon yellow">
              ▤
            </div>

            <div>

              <p>Transactions</p>

              <h2>
                {transactionCount}
              </h2>

              <span>
                All time
              </span>

            </div>

            <div className="stat-arrow yellow-text">
              ↗
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon purple">
              ◔
            </div>

            <div>

              <p>Average Expense</p>

              <h2>
                ₹{averageExpense.toFixed(2)}
              </h2>

              <span>
                Per transaction
              </span>

            </div>

            <div className="stat-arrow purple-text">
              ↗
            </div>

          </div>

        </section>


        {/* ADD / EDIT EXPENSE */}

        <section className="dashboard-card">

          <div className="section-heading">

            <div className="section-icon">
              {editingExpenseId ? "✎" : "+"}
            </div>

            <div>

              <h2>
                {editingExpenseId
                  ? "Edit Expense"
                  : "Add New Expense"}
              </h2>

              <p>
                {editingExpenseId
                  ? "Update your expense details"
                  : "Track where your money goes"}
              </p>

            </div>

          </div>


          <form
            className="expense-form"
            onSubmit={
              editingExpenseId
                ? handleUpdateExpense
                : handleAddExpense
            }
          >

            {/* TITLE */}

            <div>

              <label>
                Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Grocery shopping"
                value={formData.title}
                onChange={handleChange}
              />

            </div>


            {/* AMOUNT */}

            <div>

              <label>
                Amount
              </label>

              <input
                type="number"
                name="amount"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={handleChange}
              />

            </div>


            {/* CATEGORY */}

            <div>

              <label>
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >

                <option value="Food">
                  🍴 Food
                </option>

                <option value="Shopping">
                  🛒 Shopping
                </option>

                <option value="Transport">
                  🚗 Transport
                </option>

                <option value="Bills">
                  🏠 Bills
                </option>

                <option value="Entertainment">
                  🎬 Entertainment
                </option>

                <option value="Health">
                  💊 Health
                </option>

              </select>

            </div>


            {/* DESCRIPTION */}

            <div>

              <label>
                Description
              </label>

              <input
                type="text"
                name="description"
                placeholder="Optional description"
                value={formData.description}
                onChange={handleChange}
              />

            </div>


            {/* BUTTONS */}

            {editingExpenseId ? (

              <div className="edit-form-buttons">

                <button
                  type="submit"
                  className="update-expense-button"
                  disabled={updatingExpense}
                >
                  {updatingExpense
                    ? "Updating..."
                    : "✓ Update Expense"}
                </button>

                <button
                  type="button"
                  className="cancel-edit-button"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>

              </div>

            ) : (

              <button
                type="submit"
                disabled={addingExpense}
              >
                {addingExpense
                  ? "Adding..."
                  : "+ Add Expense"}
              </button>

            )}

          </form>


          {error && (
            <div
              className="auth-error"
              style={{
                marginTop: "20px",
                marginBottom: "0",
              }}
            >
              {error}
            </div>
          )}


          {message && (
            <div className="dashboard-success">
              {message}
            </div>
          )}

        </section>


        {/* RECENT EXPENSES */}

        <section className="dashboard-card recent-card">

          <div className="section-heading">

            <div className="section-icon">
              ☷
            </div>

            <div>

              <h2>
                Recent Expenses
              </h2>

              <p>
                Your latest transactions
              </p>

            </div>


            <button
              type="button"
              className="view-all"
            >
              View All
            </button>

          </div>


          {loadingExpenses ? (

            <div className="empty-state">

              <h2>
                Loading expenses...
              </h2>

            </div>

          ) : expenses.length === 0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                💸
              </div>

              <h2>
                No expenses yet
              </h2>

              <p>
                Add your first expense above to get started.
              </p>

            </div>

          ) : (

            <div className="expense-table-wrapper">

              <table className="expense-table">

                <thead>

                  <tr>
                    <th>Category</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>

                </thead>


                <tbody>

                  {expenses
                    .slice(0, 10)
                    .map((expense) => (

                      <tr key={expense._id}>

                        <td>

                          <span className="expense-category">
                            {expense.category}
                          </span>

                        </td>


                        <td>
                          {expense.title}
                        </td>


                        <td>
                          {expense.description || "-"}
                        </td>


                        <td className="expense-amount">
                          ₹
                          {Number(
                            expense.amount
                          ).toFixed(2)}
                        </td>


                        <td>
                          {new Date(
                            expense.date
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </td>


                        <td>

                          <div className="expense-actions">

                            <button
                              type="button"
                              className="edit-expense-button"
                              onClick={() =>
                                handleEditExpense(
                                  expense
                                )
                              }
                            >
                              Edit
                            </button>


                            <button
                              type="button"
                              className="delete-expense-button"
                              onClick={() =>
                                handleDeleteExpense(
                                  expense._id
                                )
                              }
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;