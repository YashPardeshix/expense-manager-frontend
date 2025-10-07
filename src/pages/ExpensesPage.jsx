import { useState, useEffect } from "react";
import {
  getExpenses,
  createExpense,
  deleteExpense,
  updateExpense,
} from "../services/expenseService";
import ExpenseForm from "../components/ExpenseForm";

function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    setLoading(true);
    const fetchExpenses = async () => {
      try {
        const data = await getExpenses();
        setExpenses(data);
        setError(null);
      } catch (err) {
        const errorMessage =
          err.response?.data?.message ||
          err.message ||
          "Error fetching expenses";
        setError(errorMessage);
        console.error("Error fetching expenses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  const handleExpenseAdded = async (expenseData) => {
    try {
      const newExpense = await createExpense({
        ...expenseData,
        userId: "60c72b2f9e1d8c001c8e4e1a",
      });
      setExpenses((prev) => [...prev, newExpense]);
      setError(null);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Error creating expense";
      setError(errorMessage);
      console.error("Error creating expense:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((exp) => exp._id !== id));
      setError(null);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Error deleting expense";
      setError(errorMessage);
      console.error("Error deleting expense:", err);
    }
  };

  const handleExpenseUpdated = async (id, updatedData) => {
    try {
      const updatedExpense = await updateExpense(id, {
        ...updatedData,
        userId: "60c72b2f9e1d8c001c8e4e1a",
      });
      setExpenses((prev) =>
        prev.map((exp) => (exp._id === id ? updatedExpense : exp))
      );
      setEditingExpense(null);
      setError(null);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Error updating expense";
      setError(errorMessage);
      console.error("Error updating expense:", err);
    }
  };

  const handleEditClick = (expenseToEdit) => {
    setEditingExpense(expenseToEdit);
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
    setError(null);
  };

  return (
    <div className="page">
      <main>
        <header className="page-header">
          <h2 className="page-title">Expenses</h2>
        </header>

        <section>
          <ExpenseForm
            onSave={handleExpenseAdded}
            initialData={editingExpense}
            onUpdate={handleExpenseUpdated}
          />

          {editingExpense && (
            <div className="btn-row-sm">
              <button onClick={handleCancelEdit} className="btn btn-secondary">
                Cancel Edit
              </button>
            </div>
          )}
        </section>

        {loading && <p className="muted stack-md">Loading expenses…</p>}
        {error && <div className="error-message stack-md">{error}</div>}

        {!loading && !error && expenses.length === 0 && (
          <div className="empty-state stack-md">No expenses found</div>
        )}

        {!loading && !error && expenses.length > 0 && (
          <section className="stack-lg">
            <h3 className="section-title">Recent Expenses</h3>
            <ul className="expense-grid">
              {expenses.map((exp) => (
                <li key={exp._id} className="list-item">
                  <div className="item-top">
                    <span className="badge-primary">{exp.category}</span>
                    <span className="item-amount">
                      ₹{exp.amount?.$numberDecimal || exp.amount}
                    </span>
                  </div>

                  <div className="item-desc">{exp.description}</div>

                  <div className="item-footer">
                    <span className="item-date">
                      {new Date(exp.date).toLocaleDateString()}
                    </span>

                    <div className="btn-group">
                      <button
                        onClick={() => handleEditClick(exp)}
                        className="btn btn-secondary"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(exp._id)}
                        className="btn btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}

export default ExpensesPage;
