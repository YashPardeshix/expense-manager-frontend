import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ExpenseForm from "../ExpenseForm";
import "@testing-library/jest-dom";

describe("ExpenseForm", () => {
  const mockOnSave = jest.fn();
  const mockOnUpdate = jest.fn();

  beforeEach(() => {
    mockOnSave.mockClear();
    mockOnUpdate.mockClear();
  });

  it('should render the form with "Add Expense" title by default', () => {
    render(<ExpenseForm onSave={mockOnSave} onUpdate={mockOnUpdate} />);

    expect(
      screen.getByRole("heading", { name: /add expense/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add expense/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  });

  it('should render the form with "Edit Expense" title and pre-populate fields when initialData is provided', () => {
    const mockExpense = {
      _id: "60c72b2f9e1d8c001c8e4e1b",
      amount: { $numberDecimal: "75.50" },
      category: "Travel",
      description: "Train ticket",
      date: "2025-11-15T00:00:00.000Z",
    };

    render(
      <ExpenseForm
        initialData={mockExpense}
        onSave={mockOnSave}
        onUpdate={mockOnUpdate}
      />
    );

    expect(
      screen.getByRole("heading", { name: /edit expense/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /update expense/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/amount/i)).toHaveValue(75.5);
    expect(screen.getByLabelText(/category/i)).toHaveValue("Travel");
    expect(screen.getByLabelText(/description/i)).toHaveValue("Train ticket");
    expect(screen.getByLabelText(/date/i)).toHaveValue("2025-11-15");
  });

  it("should call onSave with correct data when submitting a new expense", async () => {
    render(<ExpenseForm onSave={mockOnSave} onUpdate={mockOnUpdate} />);

    fireEvent.change(screen.getByLabelText(/amount/i), {
      target: { value: "123.45" },
    });
    fireEvent.change(screen.getByLabelText(/category/i), {
      target: { value: "Shopping" },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: "New shoes" },
    });
    fireEvent.change(screen.getByLabelText(/date/i), {
      target: { value: "2025-12-01" },
    });

    fireEvent.click(screen.getByRole("button", { name: /add expense/i }));

    await waitFor(() => {
      expect(mockOnSave).toHaveBeenCalledTimes(1);
      expect(mockOnSave).toHaveBeenCalledWith({
        amount: "123.45",
        category: "Shopping",
        description: "New shoes",
        date: "2025-12-01",
      });
    });

    // Verify form resets
    expect(screen.getByLabelText(/amount/i)).toHaveValue(null);
    expect(screen.getByLabelText(/category/i)).toHaveValue("Food");
  });

  it("should call onUpdate with correct data when submitting an edited expense", async () => {
    const mockExpense = {
      _id: "60c72b2f9e1d8c001c8e4e1b",
      amount: { $numberDecimal: "75.50" },
      category: "Travel",
      description: "Train ticket",
      date: "2025-11-15T00:00:00.000Z",
    };
    render(
      <ExpenseForm
        initialData={mockExpense}
        onSave={mockOnSave}
        onUpdate={mockOnUpdate}
      />
    );

    fireEvent.change(screen.getByLabelText(/amount/i), {
      target: { value: "80.00" },
    });
    fireEvent.change(screen.getByLabelText(/description/i), {
      target: { value: "Bus ticket" },
    });

    fireEvent.click(screen.getByRole("button", { name: /update expense/i }));

    await waitFor(() => {
      expect(mockOnUpdate).toHaveBeenCalledTimes(1);
      expect(mockOnUpdate).toHaveBeenCalledWith(mockExpense._id, {
        amount: "80.00",
        category: "Travel",
        description: "Bus ticket",
        date: "2025-11-15",
      });
    });

    // Verify form resets
    expect(screen.getByLabelText(/amount/i)).toHaveValue(null);
    expect(screen.getByLabelText(/category/i)).toHaveValue("Food");
  });
});
