# Ettly Calculation Tree (Frontend)

This is the frontend for the Ettly "Calculation Tree" application, a full-stack project where users can start discussions with a number and others can reply with mathematical operations.

This application is built with **React**, **TypeScript**, and **Vite**, and uses **Zustand** for state management.

  - **Live Frontend:** [https://ettly-round-2-frontend.netlify.app/](https://ettly-round-2-frontend.netlify.app/)
  - **Backend Repository:** [https://github.com/Kareem-33/Ettly-Round-2-Backend](https://www.google.com/search?q=https://github.com/Kareem-33/Ettly-Round-2-Backend)

-----

## \#\# Features

  * **User Authentication:** Users can register and log in to participate.
  * **Create Calculations:** Logged-in users can start a new "tree" by posting a starting number.
  * **Reply with Operations:** Users can reply to any calculation (a "node") by choosing an operation (`+`, `-`, `*`, `/`) and a new number.
  * **Recursive Tree View:** All calculations are displayed in a nested tree structure, similar to a comment thread.
  * **Public View:** All users (even if not registered) can view the entire calculation tree.

-----

## \#\# Tech Stack

  * **Framework:** [React](https://reactjs.org/)
  * **Bundler:** [Vite](https://vitejs.dev/)
  * **Language:** [TypeScript](https://www.typescriptlang.org/)
  * **State Management:** [Zustand](https://github.com/pmndrs/zustand)
  * **API Client:** [Axios](https://axios-http.com/)
  * **Routing:** [React Router DOM](https://reactrouter.com/)
  * **UI/Styling:** [Tailwind CSS](https://tailwindcss.com/)
  * **Icons:** [Lucide React](https://lucide.dev/)
  * **Notifications:** [React Hot Toast](https://react-hot-toast.com/)

-----

## \#\# Getting Started

### \#\#\# Prerequisites

  * Node.js (v18 or newer)
  * A running instance of the [backend server](https://www.google.com/search?q=https://github.com/Kareem-33/Ettly-Round-2-Backend).

### \#\#\# Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Kareem-33/Ettly-Round-2-Frontend.git
    cd Ettly-Round-2-Frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a file named `.env` in the root of the project and add the URL of your running backend:

    ```.env
    VITE_API_BASE_URL=http://localhost:4444
    ```

    *(Change the URL if your backend is running on a different port or is already deployed).*

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.
