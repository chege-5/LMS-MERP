# LMS Project

A complete E-Learning Management System with React Frontend and FastAPI Backend.

## Project Structure

- `backend/`: FastAPI application (Python)
- `frontend/`: React application (JavaScript/MUI)

## Prerequisites

- Python 3.9+
- Node.js 16+
- PostgreSQL (Optional, defaults to SQLite for testing)

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Linux/Mac
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Initialize the database with sample data:
   ```bash
   python seed_data.py
   ```

5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`.
   API Documentation: `http://localhost:8000/docs`

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`.

## Login Credentials (Sample Data)

- **Admin:** `admin@lms.com` / `admin123`
- **Teacher:** `teacher@lms.com` / `teacher123`
- **Student:** `student@lms.com` / `student123`

## Features Implemented

- **Authentication:** JWT based login.
- **Roles:** Admin, Teacher, Student.
- **Dashboard:** View points and available courses.
- **Courses:** List and view details.
- **Gamification:** Points system in User model.
- **UI:** Material-UI with custom theme.
