import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/landing/Landing.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'

import StudentShell from './components/layout/StudentShell.jsx'
import Dashboard from './pages/student/Dashboard.jsx'
import Courses from './pages/student/Courses.jsx'
import CourseDetail from './pages/student/CourseDetail.jsx'
import Quiz from './pages/student/Quiz.jsx'
import CertificatePage from './pages/student/CertificatePage.jsx'
import AITeacher from './pages/student/AITeacher.jsx'
import AIChat from './pages/student/AIChat.jsx'
import Homework from './pages/student/Homework.jsx'
import LiveLessons from './pages/student/LiveLessons.jsx'
import Analytics from './pages/student/Analytics.jsx'

import AdminShell from './components/layout/AdminShell.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminCourses from './pages/admin/AdminCourses.jsx'
import AdminStudents from './pages/admin/AdminStudents.jsx'
import AdminQuizzes from './pages/admin/AdminQuizzes.jsx'
import AdminHomework from './pages/admin/AdminHomework.jsx'
import AdminLive from './pages/admin/AdminLive.jsx'
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/app" element={<StudentShell />}>
        <Route index element={<Dashboard />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        <Route path="quiz/:id" element={<Quiz />} />
        <Route path="certificates" element={<CertificatePage />} />
        <Route path="ai-teacher" element={<AITeacher />} />
        <Route path="ai-chat" element={<AIChat />} />
        <Route path="homework" element={<Homework />} />
        <Route path="live" element={<LiveLessons />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>

      <Route path="/admin" element={<AdminShell />}>
        <Route index element={<AdminDashboard />} />
        <Route path="courses" element={<AdminCourses />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="quizzes" element={<AdminQuizzes />} />
        <Route path="homework" element={<AdminHomework />} />
        <Route path="live" element={<AdminLive />} />
        <Route path="analytics" element={<AdminAnalytics />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
