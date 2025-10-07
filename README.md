# 💸 Personal Expense & Budget Manager - Frontend (React/Vite)

Hey there! Welcome to the frontend of our Personal Expense & Budget Manager. This is the user-facing part of our application, built with React and Vite, designed to give you a smooth and intuitive experience for tracking your finances.

## ✨ What's This All About?

This repository holds the entire user interface for our expense management application. It allows you to:

- **View** a list of all your expenses.
- **Add** new expense entries with details like amount, category, description, and date.
- **Edit** existing expenses to correct details.
- **Delete** expenses you no longer need.

It's all connected to our robust backend API to keep your data safe and sound!

## 🌟 Core Features

- **Responsive Expense List:** See all your spending clearly organized.
- **Intuitive Expense Form:** Easily add new expenses.
- **Edit & Delete:** Full control over your existing expense records.
- **Real-time Updates:** See changes reflected instantly without refreshing.
- **Modern UI:** Styled with Tailwind CSS for a clean and user-friendly look.

## 🛠️ Tech Stack - Under the Hood

We're using a modern and efficient stack for the frontend:

- **React:** Our go-to library for building dynamic user interfaces.
- **Vite:** A super-fast build tool that makes development a breeze.
- **Tailwind CSS:** For sleek, utility-first styling that keeps our UI consistent and easy to customize.
- **Axios:** Our HTTP client for talking to the backend API.
- **Jest & React Testing Library:** For ensuring our components work exactly as users expect.

## 🚀 Getting Started Locally (For Developers)

Want to run this frontend on your own machine? Here’s how:

1.  **Clone this repository:**

    ```bash
    git clone https://github.com/YOUR_GITHUB_USERNAME/expense-manager-frontend.git
    cd expense-manager-frontend
    ```

    _(**Important:** Remember to replace `YOUR_GITHUB_USERNAME` and `expense-manager-frontend` with your actual GitHub username and the name of your repository!)_

2.  **Install all the goodies (dependencies):**

    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    In the root directory of the project, create a file named `.env`. This file will store the base URL for your backend API.

    ```
    VITE_API_BASE_URL=https://expense-manager-backend-03yg.onrender.com/api
    ```

    _(**Heads up!** This `VITE_API_BASE_URL` should point to your **deployed backend API** (the Render URL). **Never commit your `.env` file to version control.** Your `.gitignore` should already be set up to ignore `.env`.)_

4.  **Fire up the Frontend!**
    ```bash
    npm run dev
    ```
    Your frontend application should now be running locally, usually accessible at `http://localhost:5173/`.

## ✅ Running Our Tests

We ensure quality with automated tests! To run the frontend unit and integration tests:

```bash
npm run test:frontend
```

This will use Jest and React Testing Library to verify our components.

☁️ Deployment

This frontend is designed to be deployed as a static site!

Hosting Platform: Vercel
