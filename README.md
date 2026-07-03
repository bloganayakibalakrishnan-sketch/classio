# Classio LMS (Learning Management System)

Classio is a modern, full-stack Learning Management System complete with role-based access control, interactive course management, student assessments, real-time analytics, and verifiable certificate generation.

It was built with a premium interface using React and Tailwind CSS on the frontend, powered by a robust Node.js, Express, and MongoDB backend architecture.

## 🌟 Key Features

*   **Role-Based Access Control:** Distinct experiences and permissions for `Admin`, `Instructor`, and `Student`.
*   **Interactive Dashboard:** Visual analytics and timelines mapping platform activity dynamically using Recharts.
*   **User Management Module:** Clean administrative interface to create accounts, modify roles, verify emails, and issue password resets manually.
*   **Course Catalog & Enrollment:** Instructors can create rich courses, while students can browse and enroll with one click.
*   **Assessment & Quiz Engine:** Instructors can configure comprehensive multiple-choice exams. Students can take these tests natively in the browser with immediate auto-grading pass/fail results.
*   **Attendance Tracker:** Students can securely check-in daily to active classes keeping a visible chronological history of their study habits.
*   **Automated Certificate Issuance:** Students who pass their course assessments can instantly claim and download an official verified Certificate exported specifically as a high-quality `.pdf` document natively from the DOM.
*   **Profile Settings:** Complete self-service component for updating personal information and password security.

## 🛠 Tech Stack

**Frontend:**
*   **React + Vite** (For lightning-fast development and build times)
*   **Zustand** (For lightweight, scalable global state management)
*   **Tailwind CSS** (For premium, responsive, and highly customizable UI styling)
*   **Lucide React** (For clean, consistent SVG iconography)
*   **Recharts** (For dynamic timeline data mapping)
*   **jsPDF & html2canvas** (For natively rendering React components into downloadable PDFs)
*   **Axios** (For intercepting APIs seamlessly with HTTP-only cookies)

**Backend:**
*   **Node.js & Express** (For building a scalable, RESTful API architecture)
*   **MongoDB & Mongoose** (For complex, flexible NoSQL database schemas and object modeling)
*   **JSON Web Tokens (JWT) & bcryptjs** (For secure, hashed authentication mounted on HTTP-Only Cookies)

---

## 🚀 How to Run the Project Locally

### Prerequisites
Before you begin, ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v16.x or higher)
*   [MongoDB Community Server](https://www.mongodb.com/try/download/community) (Running locally, or a MongoDB Atlas URI)

### 1. Setup the Backend
1. Open your terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `backend` directory (if one doesn't exist already) and configure it:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/classio
   JWT_SECRET=supersecretjwtkey_change_me_in_production
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```
   *(Note: If you are using MongoDB Atlas, replace the `MONGO_URI` with your connection string).*
   
4. Optionally, you can run the seed script to pre-populate dummy categories (ensure MongoDB is running):
   ```bash
   node src/seed.js
   ```

5. Start the backend server:
   ```bash
   node src/server.js
   ```
   *Your backend API will now be running on `http://localhost:5000`.*

### 2. Setup the Frontend
1. Open a **new** terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `frontend` directory specifically for Vite network mapping:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *Your application will now be running on `http://localhost:5173`.*

---

## 🔒 Authentication Flow
1. Open `http://localhost:5173` in your browser.
2. Click "**Register**" to create a new generic Student account.
3. Or, if you need an **Admin** account to access the Management modules, you can register normally and manually swap the `role` to `'Admin'` inside your MongoDB Database temporarily, or utilize the `seed.js` script to generate a predefined Administrator login!

## 📄 License
This project is open-source and free to use for learning, deploying, or expanding into a massive SaaS framework.
