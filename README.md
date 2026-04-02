# FinRate - Interactive Finance Dashboard

FinRate is a modern, clean, and interactive finance dashboard built with React and Vite. It allows users to track their financial activity, visualize trends, and manage transactions with role-based access control.

## 🚀 Features

-   **Dashboard Overview**: Real-time summary of Total Balance, Income, and Expenses.
-   **Data Visualizations**: 
    -   **Balance Trend**: Time-based area chart showing the last 30 days.
    -   **Spending Breakdown**: Categorical pie chart for expense distribution.
-   **Transaction Management**:
    -   Sortable and filterable transaction list.
    -   Quick search functionality.
-   **Role-Based UI (RBAC)**:
    -   **Admin**: Full access to view and add new transactions.
    -   **Viewer**: Read-only access to dashboard and transactions.
-   **Intelligent Insights**: Automated analysis of spending patterns and savings rates.
-   **Premium UI/UX**:
    -   Glassmorphism design language.
    -   Full dark mode support.
    -   Responsive layout for mobile, tablet, and desktop.
    -   Smooth animations with Framer Motion.

## 🛠️ Tech Stack

-   **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
-   **Styling**: Vanilla CSS (Custom design system with CSS Variables)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Date Handling**: [date-fns](https://date-fns.org/)

## 📦 Setup Instructions

1.  **Clone the repository** (if applicable) or navigate to the project directory.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  **Build for production**:
    ```bash
    npm run build
    ```

## 🧠 Approach & Decisions

-   **State Management**: Used React Context API (`FinanceContext`) to handle global application state (transactions, role, theme) without the overhead of heavier libraries like Redux, ensuring a clean and modular architecture.
-   **Design Philosophy**: Implemented a "Glassmorphism" aesthetic using CSS `backdrop-filter` and semi-transparent layers to create a premium, modern feel.
-   **Data Strategy**: Used a robust mock data generator to simulate realistic financial activity, including historical trends and categorical data.
-   **RBAC Simulation**: Implemented a visible role toggle in the sidebar to easily demonstrate the difference in UI behavior between Admin and Viewer roles.

---
Built for evaluation purposes.
