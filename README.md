Employee Directory Application
This is a full-stack Employee Directory application built as a prerequisite for the MERN Stack Developer role at SPACEAI APP.

📋 Project Overview
The application is a simple directory for managing employee information. It consists of a Node.js backend with a GraphQL API and a Next.js frontend that interacts with the API to display, filter, and add employee records.

🚀 Key Features
Employee Listing: Displays a list of all employees with their name, position, and department.

Department Filtering: Allows users to filter the employee list by department.

Employee Details: A dedicated page to view all details for a single employee.

Add Employee: A form to add new employees to the directory.

Mobile-Responsive Design: The application is styled with Tailwind CSS and is fully responsive.

🛠️ Technology Stack
Backend:

Node.js: Server-side runtime environment.

Apollo Server: GraphQL server implementation.

MongoDB: NoSQL database for data storage.

MongoDB Node.js Driver: For direct database interaction (no Mongoose).

Frontend:

Next.js (App Router): React framework for building the user interface.

Apollo Client: For fetching and managing GraphQL data on the client side.

Tailwind CSS: Utility-first CSS framework for styling.

💻 How to Run the Application
Follow these steps to set up and run the project locally.

1. Backend Setup
Navigate to the backend directory.

cd backend

Install the dependencies.

npm install

Create a .env file with your MongoDB connection string.

MONGO_URI=mongodb://localhost:27017/employee_directory

Start the backend server. This will also seed the database with initial data on the first run.

npm start

The server will run at http://localhost:4000.

2. Frontend Setup
Open a new terminal window and navigate to the frontend directory.

cd frontend

Install the dependencies.

npm install

Start the Next.js development server.

npm run dev

The application will be available at http://localhost:3000.

📄 Submission Details
This project demonstrates a working solution that meets all the requirements of the MERN Stack Developer assignment, including:

A functional Node.js GraphQL API with a seeded database.

A responsive Next.js frontend with dynamic routing and data handling via Apollo Client.

A clean component structure and effective state management.

A professional, consistent UI design with proper error handling.