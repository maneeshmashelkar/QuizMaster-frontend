# QuizMaster Frontend

A modern React frontend for the Quiz Management System built with Vite, Tailwind CSS, and shadcn/ui.

DEMO: [https://quiz-master-mvp.vercel.app](https://quiz-master-mvp.vercel.app)
## Features

- **Admin Portal**: Create, manage, and delete quizzes
- **User Dashboard**: Take quizzes and track progress
- **Public Quiz Access**: Browse and take quizzes anonymously
- **Multiple Question Types**: MCQ, True/False, and Text questions
- **Real-time Results**: Instant feedback with detailed scoring
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 19** with Vite
- **Redux Toolkit** for state management
- **React Hook Form** for form validation
- **React Router DOM** for routing
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Axios** for API calls
- **React Hot Toast** for notifications

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update the API URL in `.env`:
```
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Navbar, Footer, ProtectedRoute)
│   ├── admin/          # Admin-specific components
│   ├── user/           # User-specific components
│   ├── quiz/           # Quiz-related components
│   └── ui/             # Reusable UI components (shadcn/ui)
├── pages/              # Page components
├── store/              # Redux store and slices
├── services/           # API service layer
└── lib/                # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The frontend integrates with the Quiz Management System backend API:

- **Authentication**: Admin and User login/register
- **Quiz Management**: CRUD operations for quizzes
- **Quiz Taking**: Public quiz access and submission
- **Results**: User result tracking and display

## User Flows

### Admin Flow
1. Register/Login as Admin
2. Create quizzes with multiple question types
3. Manage existing quizzes (edit/delete)
4. View quiz statistics

### User Flow
1. Register/Login as User (optional)
2. Browse available quizzes
3. Take quizzes and get instant results
4. Track progress in dashboard

### Public Flow
1. Browse quizzes without registration
2. Take quizzes anonymously
3. View results immediately

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Quiz Management System.
