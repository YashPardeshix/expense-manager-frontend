import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5002/api";

const createExpense = async (expenseData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/expenses`, expenseData);
    return response.data;
  } catch (error) {
    console.error(`Error creating expense: ${error.message}`);
    throw error;
  }
};

const getExpenses = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/expenses`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching expenses: ${error.message}`);
    throw error;
  }
};

const getExpenseById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/expenses/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching the expense: ${error.message}`);
    throw error;
  }
};

const updateExpense = async (id, updatedData) => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/expenses/${id}`,
      updatedData
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating the expense: ${error.message}`);
    throw error;
  }
};

const deleteExpense = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/expenses/${id}`);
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
