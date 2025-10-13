import axiosInstance from "../utils/axiosInstance";

const createExpense = async (expenseData) => {
  try {
    const response = await axiosInstance.post("/expenses", expenseData);
    return response.data;
  } catch (error) {
    console.error(`Error creating expense: ${error.message}`);
    throw error;
  }
};

const getExpenses = async () => {
  try {
    const response = await axiosInstance.get("/expenses");
    return response.data;
  } catch (error) {
    console.error(`Error fetching expenses: ${error.message}`);
    throw error;
  }
};

const getExpenseById = async (id) => {
  try {
    const response = await axiosInstance.get(`/expenses/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching the expense: ${error.message}`);
    throw error;
  }
};

const updateExpense = async (id, updatedData) => {
  try {
    const response = await axiosInstance.put(`/expenses/${id}`, updatedData);
    return response.data;
  } catch (error) {
    console.error(`Error updating the expense: ${error.message}`);
    throw error;
  }
};

const deleteExpense = async (id) => {
  try {
    const response = await axiosInstance.delete(`/expenses/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting the expense: ${error.message}`);
    throw error;
  }
};

export {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
};
