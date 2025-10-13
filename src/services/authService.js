import axiosInstance from "../utils/axiosInstance";

const register = async (userData) => {
  try {
    const response = await axiosInstance.post("/users/register", userData);
    if (response.data.token) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    console.error(
      "Error during registration:",
      error.response ? error.response.data : error.message
    );
    throw (
      error.response?.data?.message || error.message || "Registration failed"
    );
  }
};

const login = async (credentials) => {
  try {
    const response = await axiosInstance.post("/users/login", credentials);
    if (response.data.token) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    console.error(
      `Error during login:`,
      error.response ? error.response.data : error.message
    );
    throw error.response?.data?.message || error.message || "Login Failed";
  }
};

const logout = () => {
  localStorage.removeItem("user");
};

const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get("/users/profile");
    return response.data;
  } catch (error) {
    console.error(
      "Error fetching user profile:",
      error.response ? error.response.data : error.message
    );
    throw (
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch user profile"
    );
  }
};

export { register, login, logout, getUserProfile };
