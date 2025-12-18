**Equipment Tracker Application**

*The Equipment Tracker Application is a simple full-stack web application designed to manage equipment records efficiently. The project focuses on implementing core Create, Read, Update, and Delete (CRUD) operations using a clean and modular architecture.*


**Objective**

The objective of this project is to build a lightweight and functional web application that allows users to:

1. View a list of equipment in a structured format
2. Add new equipment records
3. Update existing equipment information
4. Remove equipment records

The application emphasizes functionality, clarity, and maintainability over advanced features or complex user interfaces. 

**Technology Stack**

*Frontend*
1. React (Single Page Application)
2.  JavaScript (ES6+)
3. Axios for API communication
4. Basic CSS for styling

*Backend*
1. Node.js
2. Express.js

*RESTful API architecture*
*CORS enabled for cross-origin communication*

*Data Storage*
1. Local JSON file for data persistence

**Application Architecture**

Frontend (React)
↓
Backend (Express REST API)
↓
JSON File Storage

**How to Run the Application Locally**

*Backend Setup*

1. Navigate to the backend directory(cd backend)
2. Install dependencies(express,cors,fs(built-in))
3. Start the backend server(node index.js)

Backend:-    http://localhost:5000/api/equipment

⚠️ **Important:** Backend must be running before frontend.

*Frontend Setup*

1. Navigate to the frontend directory(cd frontend)
2. Install dependencies(axios)
3. Start the frontend application(npm start)

The application will be accessible at: http://localhost:3000

**API Endpoints**

1. GET     /api/equipment            Retrieve all equipment records
2. POST    /api/equipment            Add a new equipment record
3. PUT     /api/equipment/:id        Update an existing equipment record
4. DELETE  /api/equipment/:id        Delete an equipment record


**Design Considerations:**

1. The application is implemented as a single-page application for simplicity and responsiveness.
2. JSON file storage was chosen to reduce setup complexity and align with the time constraints of the assignment.
3. The backend API is designed in a way that allows easy migration to a database solution if required.

**Possible Enhancements**

1. Replace JSON file storage with a database such as MongoDB
2. Implement pagination for large datasets
3. Improve UI using a component library
4. Add unit and integration tests
