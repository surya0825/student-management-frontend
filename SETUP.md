# Quick Start Guide - Student Management System

## Prerequisites

Ensure you have the following installed:
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Backend Spring Boot server running on `http://localhost:8080`

## Setup Steps

### Step 1: Install Dependencies
```bash
cd student-management-frontend
npm install
```

### Step 2: Ensure Backend is Running
Make sure your Spring Boot backend is running on `http://localhost:8080`. You should be able to access:
- `GET http://localhost:8080/students`

### Step 3: Start Development Server
```bash
npm run dev
```

You'll see output like:
```
  VITE v8.0.12  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Open in Browser
Open your browser and navigate to: `http://localhost:5173`

## Application Flow

### 🏠 Home Page (`/`)
- Landing page with two action cards
- Click "Get Started" to add a student
- Click "Manage Students" to view all students

### 🧑‍🎓 Show Students (`/students`)
- View all students in a responsive table
- **Search**: Type in the search box to filter by name, email, or course
- **Edit**: Click the Edit button to modify a student
- **Delete**: Click the Delete button, confirm in the popup, then the student is deleted
- Shows total student count at the top

### ➕ Add Student (`/add`)
- Fill in the form: Name, Email, Course, Age
- All fields are required
- Email must be in valid format (e.g., user@example.com)
- Age must be between 1 and 150
- Click "Add Student" to save
- You'll be redirected to the students list on success

### ✏️ Edit Student (`/edit/:id`)
- Form is pre-filled with current student data
- Modify any field you want to change
- Click "Update Student" to save changes
- You'll be redirected to the students list on success

## Features Overview

✅ **Modern UI** - Professional dashboard design
✅ **Responsive** - Works on all devices (mobile, tablet, desktop)
✅ **Search** - Real-time filtering of students
✅ **Validation** - Client-side form validation with error messages
✅ **Confirmation** - Delete confirmation popup prevents accidents
✅ **Loading States** - Visual feedback during API calls
✅ **Error Handling** - User-friendly error messages
✅ **Navigation** - Easy-to-use navbar with active link highlighting

## Keyboard Shortcuts

- Click the navbar home icon/logo to return home
- Use Tab to navigate between form fields
- Press Enter to submit forms
- Click Cancel button or navigate away to go back

## Troubleshooting

### Backend Not Connecting
**Error**: "Network Error" or "Cannot reach API"
**Solution**:
1. Ensure backend is running on `http://localhost:8080`
2. Check backend is accessible by visiting `http://localhost:8080/students` in your browser
3. If running on different port, update `src/services/api.js`

### Dependencies Not Installing
**Error**: `npm install` fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Try install again
npm install
```

### Port Already in Use
**Error**: `EADDRINUSE` or "Address already in use"
**Solution**:
```bash
# Kill the process using the port (Ctrl+C in terminal)
# or
# Vite will automatically use the next available port
```

### Styles Not Loading
**Solution**:
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Ensure index.html has Bootstrap CDN links
- Check browser console for CSS load errors

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting (if configured)
npm run lint
```

## Project Structure

```
student-management-frontend/
├── src/
│   ├── components/          # Reusable components
│   ├── pages/              # Page components
│   ├── services/           # API service
│   ├── styles/             # CSS files
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
└── vite.config.js          # Vite config
```

## Important Notes

⚠️ **Backend API**: The frontend expects the backend to be running. Without it, all API calls will fail.

⚠️ **Database**: Student data is stored in the backend database. Clearing the frontend cache won't affect student data.

⚠️ **Changes**: If you modify component code, the dev server automatically hot-reloads changes.

## Next Steps

1. ✅ Start the backend server
2. ✅ Run `npm install` to install dependencies
3. ✅ Run `npm run dev` to start the frontend
4. ✅ Open `http://localhost:5173` in your browser
5. ✅ Test the application by adding/editing/deleting students

## Support

For detailed information about the refactoring, see `FRONTEND_REFACTOR.md`

For React documentation: https://react.dev
For Bootstrap documentation: https://getbootstrap.com
