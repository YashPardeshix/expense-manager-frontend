import { useState, useEffect } from "react";

function ExpenseForm({ initialData = null, onSave, onUpdate }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (initialData) {
      setAmount(initialData.amount?.$numberDecimal || initialData.amount || "");
      setCategory(initialData.category || "Food");
      setDescription(initialData.description || "");
      setDate(
        initialData.date
          ? new Date(initialData.date).toISOString().split("T")[0]
          : ""
      );
    } else {
      setAmount("");
      setCategory("Food");
      setDescription("");
      setDate("");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const expenseData = { amount, category, description, date };

    if (initialData && initialData._id) {
      onUpdate(initialData._id, expenseData);

      setAmount("");
      setCategory("Food");
      setDescription("");
      setDate("");
    } else {
      onSave(expenseData);

      setAmount("");
      setCategory("Food");
      setDescription("");
      setDate("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h3 className="form-title">
        {initialData ? "Edit Expense" : "Add Expense"}
      </h3>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="amount" className="label">
            Amount
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="input"
            placeholder="0.00"
          />
        </div>

        <div className="form-field">
          <label htmlFor="date" className="label">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="input"
          />
        </div>

        <div className="form-field">
          <label htmlFor="category" className="label">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="select"
          >
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-field md:col-span-2">
          <label htmlFor="description" className="label">
            Description
          </label>
          <input
            id="description"
            type="text"
            value={description}
            placeholder="Optional notes"
            onChange={(e) => setDescription(e.target.value)}
            className="input"
          />
        </div>
      </div>

      <div className="btn-row">
        <button
          type="submit"
          className={`btn btn-block ${
            initialData ? "btn-success" : "btn-primary"
          }`}
        >
          {initialData ? "Update Expense" : "Add Expense"}
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;
