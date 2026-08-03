# 🎓 Classio LMS

Classio is a premium, modern, full-stack Learning Management System (LMS) designed to deliver a cohesive experience for administrators, instructors, and students. Featuring a responsive dashboard, automated PDF certificate generation, assessment testing, and attendance monitoring, Classio showcases high-performance MERN architecture built for scalability.

![Classio LMS Dashboard](assets/dashboard_mockup.png)

---

## 🛠️ Technology Stack & Badges

Classio is powered by a robust and modern stack:

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

---

## 📋 Table of Contents

1. [Key Features by Role](#-key-features-by-role)
2. [Project Architecture](#%EF%B8%8F-project-architecture)
3. [Database Models](#-database-models)
4. [API Endpoints Directory](#-api-endpoints-directory)
5. [Local Development & Setup](#%EF%B8%8F-local-development--setup)
6. [Prepopulated Seed Credentials](#%EF%B8%8F-prepopulated-seed-credentials)
7. [Core Workflows](#%EF%B8%8F-core-workflows)
8. [License](#-license)

---

## 🌟 Key Features by Role

Classio uses Role-Based Access Control (RBAC) to segment functionality for three specific user personas:

### 🎓 For Students
*   **Active Course Catalog:** Browse available courses, view detailed curriculum, and enroll with a single click.
*   **Attendance Tracker:** Confirm attendance daily with a chronological record of study habits.
*   **Assessment & Quiz Interface:** Take comprehensive multiple-choice exams directly in the browser. Receive immediate pass/fail feedback based on configured passing scores.
*   **Automated PDF Certificates:** Pass assessments to instantly unlock, view, and download verified achievement certificates, rendered as pixel-perfect PDFs from the client-side DOM.
*   **Real-time Notifications:** Receive instant feedback when course status changes or new assessments are added.

### 🏫 For Instructors
*   **Course Builder:** Create, update, and manage course structures, description metadata, and lecture materials (Videos, PDFs, or links).
*   **Assessment Engine:** Configure detailed custom multiple-choice assessments for courses and set pass thresholds.
*   **Student Activity Overview:** Monitor course enrollment metrics and assessment scores.

### 🛡️ For Administrators
*   **Platform Dashboard:** Real-time metrics overview, visual data analytics, and timelines powered by Recharts mapping daily platform engagement.
*   **User Management:** Centralized administrative control to create accounts, modify user roles (`Admin`, `Instructor`, `Student`), and manually activate or toggle user properties.

---

## 🏛️ Project Architecture

Classio is clean and decoupled, partitioning frontend and backend concerns. Below is a map of the directory structure:

```bash
Classio/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route handler logic and database interaction
│   │   ├── middleware/       # Authentication (JWT verification) & Role Authorizers
│   │   ├── models/           # Mongoose MongoDB schemas
│   │   ├── routes/           # RESTful API route registers
│   │   ├── seed.js           # Database sandbox pre-population script
│   │   └── server.js         # Main Express entry point
│   ├── .env.example          # Sample environment configurations
│   └── package.json          # Node dependencies
├── frontend/
│   ├── src/
│   │   ├── components/       # Global Shared Layout (Sidebar, Header, etc.)
│   │   ├── pages/            # Page-view views (Dashboard, Courses, Quizzes, etc.)
│   │   ├── store/            # Client-side global state slices via Zustand
│   │   ├── App.jsx           # Routing & global configuration
│   │   ├── index.css         # Styling system base configuration
│   │   └── main.jsx          # React app mount anchor
│   ├── package.json          # Vite + React dependencies
│   ├── tailwind.config.js    # UI configuration file
│   └── vite.config.js        # Vite compiler rules
└── README.md
```

---

## 🗃️ Database Models

Classio utilizes a MongoDB database accessed via **Mongoose ORM** schemas:

*   **User (`User.js`):** Contains user credentials, hashed password (using `bcryptjs`), and permissions (`Admin`, `Instructor`, `Student`).
*   **Course (`Course.js`):** Manages information about lectures, descriptions, and linked assets (Videos, PDFs, external links) mapped to a specific instructor.
*   **Enrollment (`Enrollment.js`):** Links students to courses and tracks course progress.
*   **Attendance (`Attendance.js`):** Tracks present/absent logs daily per student and course, supporting manual or future automated check-ins.
*   **Assessment (`Assessment.js`):** Holds quizzes, question text, array options, correct answers, and minimum passing percentage thresholds.
*   **Result (`Assessment.js`):** Holds scoring records for students who submitted an assessment.
*   **Certificate (`Certificate.js`):** Represents verifiable completed course records generating a unique certificate ID for authenticity validation.

---

## 🔌 API Endpoints Directory

All backend routes are protected appropriately.

| Context | Endpoint | Method | Role Restriction | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/seed` | `GET` | Public | Seeds database with sandbox profiles (admin/instructor/student) |
| **Auth** | `/api/auth/register` | `POST` | Public | Registers a new user (Default: Student) |
| **Auth** | `/api/auth/login` | `POST` | Public | Authenticates credentials and sets HTTP-only cookies |
| **Auth** | `/api/auth/logout` | `POST` | Public | Clears authorization cookies |
| **Auth** | `/api/auth/profile` | `GET` | Authenticated | Retrieves current authenticated profile |
| **Auth** | `/api/auth/profile` | `PUT` | Authenticated | Updates personal information or password |
| **Users** | `/api/users/` | `GET` | Admin | Fetches list of all users |
| **Users** | `/api/users/` | `POST` | Admin | Creates a new user with manual role selection |
| **Users** | `/api/users/:id` | `PUT` | Admin | Modifies user data or role settings |
| **Users** | `/api/users/:id` | `DELETE` | Admin | Permanently deletes a user from the database |
| **Courses** | `/api/courses/` | `GET` | Authenticated | Lists all active courses |
| **Courses** | `/api/courses/` | `POST` | Instructor, Admin | Creates a new course |
| **Courses** | `/api/courses/:id` | `PUT` | Instructor, Admin | Edits details of a specific course |
| **Courses** | `/api/courses/:id` | `DELETE` | Instructor, Admin | Removes a course |
| **Courses** | `/api/courses/:courseId/enroll` | `POST` | Student | Enrolls student into a course |
| **Attendance** | `/api/attendance/` | `GET` | Authenticated | Gets attendance records |
| **Attendance** | `/api/attendance/` | `POST` | Authenticated | Marks attendance check-in for a course |
| **Assessments** | `/api/assessments/` | `GET` | Authenticated | Retrieves all configured course assessments |
| **Assessments** | `/api/assessments/` | `POST` | Instructor, Admin | Creates a new multiple-choice quiz |
| **Assessments** | `/api/assessments/:assessmentId/submit` | `POST` | Student | Evaluates quiz answers, saves score, and marks pass status |
| **Certificates**| `/api/certificates/` | `GET` | Authenticated | Fetches claimed certificates for logged student |
| **Certificates**| `/api/certificates/generate` | `POST` | Authenticated | Registers certificate generation for a passed assessment |
| **Certificates**| `/api/certificates/verify/:certId`| `GET` | Public | Verifies validity of a certificate using its unique ID |
| **Analytics** | `/api/dashboard/analytics` | `GET` | Authenticated | Gathers platform registration and attendance logs |
| **Notification**| `/api/notifications/` | `GET` | Authenticated | Fetches user system alerts |

---

## ⚙️ Local Development & Setup

Follow these steps to run Classio locally on your machine:

### Prerequisites
*   **Node.js** (v16.x or higher)
*   **MongoDB Community Server** (running locally) or a **MongoDB Atlas** database instance.

### 1. Setup the Backend
1.  Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure your environment parameters. Create a `.env` file in the root of the `backend` folder:
    ```env
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/classio
    JWT_SECRET=supersecretkey_change_me_in_production
    CLIENT_URL=http://localhost:5173
    NODE_ENV=development
    ```
4.  **Seed the Database:** Populate your database with the default admin, instructor, and student accounts.
    *   **Terminal Option:** If you have local access to your database, run:
        ```bash
        node src/seed.js
        ```
    *   **HTTP API Option (Recommended for Cloud/Atlas environments experiencing local DNS restrictions):** Simply start the server (Step 5) and navigate to `http://localhost:5000/api/auth/seed` in your browser (or use the deployed URL `https://<your-backend-domain>/api/auth/seed`). This will connect to the active MongoDB instance and populate the seed records.

5.  Start the backend development server:
    ```bash
    node src/server.js
    ```

### 2. Setup the Frontend
1.  Open a new terminal window and navigate to the `frontend` folder:
    ```bash
    cd ../frontend
    ```
2.  Install frontend dependencies:
    ```bash
    npm install
    ```
3.  Configure environment routes. Create a `.env` file in the root of the `frontend` folder:
    ```env
    VITE_API_URL=http://localhost:5000/api
    ```
4.  Launch the Vite server:
    ```bash
    npm run dev
    ```
5.  Access the web application in your browser at `http://localhost:5173`.

---

## 🔑 Prepopulated Seed Credentials

Running `node src/seed.js` pre-populates your database with accounts configured for easy feature exploration:

| Account Type | Email | Password | Allowed Dashboards & Panels |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@classio.com` | `password123` | Analytics, User Manager, Course & Assessment Management |
| **Instructor**| `instructor@classio.com` | `password123` | Course Builder, Assessments Configuration |
| **Student** | `student@classio.com` | `password123` | Attendance log, Catalog Enrollment, Assessments, Certificates |

---

## 🔄 Core Workflows

### Certificate Validation Flow
1.  **Student** enrolls and reviews course curriculum.
2.  Once comfortable, the Student takes the course **Assessment**.
3.  If the submission score meets the **passing threshold** (e.g., 50%), the student triggers the `/api/certificates/generate` endpoint.
4.  The client utilizes `html2canvas` and `jsPDF` to compile a beautiful vector graphics PDF certificate, embedded with a unique `certificateId` from the backend database schema.
5.  Third parties can hit `/api/certificates/verify/:certId` to confirm the validity of the achievement.

### State Management (Zustand)
Frontend data is managed modularly in `frontend/src/store/`:
*   `authStore.js` intercepts authentication state, managing session cookies and loading credentials on mount.
*   `courseStore.js` manages course arrays, filters, editing toggles, and enrollments.
*   Separate stores for `assessmentStore`, `attendanceStore`, and `userStore` isolate domain logic, reducing component re-render footprints.

---

## 📄 License

This project is licensed under the MIT License. You are free to modify, expand, or commercially deploy Classio LMS.
