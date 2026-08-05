import { createContext, useContext, useState } from 'react'
import * as mock from '../data/mockData.js'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [courses, setCourses] = useState(mock.courses)
  const [homeworks, setHomeworks] = useState(mock.homeworks)
  const [quizzes, setQuizzes] = useState(mock.quizzes)
  const [studentsList, setStudentsList] = useState(mock.studentsList)

  // ---------- Lessons progress ----------
  const toggleLessonDone = (courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c
        const curriculum = c.curriculum.map((l) =>
          l.id === lessonId ? { ...l, done: !l.done } : l
        )
        const doneCount = curriculum.filter((l) => l.done).length
        const progress = Math.round((doneCount / curriculum.length) * 100)
        return { ...c, curriculum, progress }
      })
    )
  }

  // ---------- Homework ----------
  const submitHomework = (id) => {
    setHomeworks((prev) =>
      prev.map((h) => (h.id === id ? { ...h, status: 'submitted' } : h))
    )
  }

  const gradeHomework = (id, grade) => {
    setHomeworks((prev) =>
      prev.map((h) => (h.id === id ? { ...h, status: 'graded', grade: Number(grade) } : h))
    )
  }

  // ---------- Courses (admin) ----------
  const addCourse = (course) => {
    const id = `c${Date.now()}`
    setCourses((prev) => [
      {
        id,
        progress: 0,
        rating: 0,
        students: 0,
        curriculum: [],
        color: 'signal',
        image: '',
        ...course,
      },
      ...prev,
    ])
    return id
  }

  const editCourse = (id, updates) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)))
  }

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id))
  }

  // ---------- Lessons (admin, inside a course) ----------
  const addLesson = (courseId, lesson) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c
        const newLesson = { id: `l${Date.now()}`, done: false, ...lesson }
        const curriculum = [...c.curriculum, newLesson]
        return { ...c, curriculum, lessons: curriculum.length }
      })
    )
  }

  const editLesson = (courseId, lessonId, updates) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c
        const curriculum = c.curriculum.map((l) => (l.id === lessonId ? { ...l, ...updates } : l))
        return { ...c, curriculum }
      })
    )
  }

  const deleteLesson = (courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c
        const curriculum = c.curriculum.filter((l) => l.id !== lessonId)
        return { ...c, curriculum, lessons: curriculum.length }
      })
    )
  }

  // ---------- Quizzes / Tests (admin) ----------
  const addQuiz = (quiz) => {
    setQuizzes((prev) => [...prev, { id: `q${Date.now()}`, ...quiz }])
  }

  const editQuiz = (id, updates) => {
    setQuizzes((prev) => prev.map((q) => (q.id === id ? { ...q, ...updates } : q)))
  }

  const deleteQuiz = (id) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id))
  }

  // ---------- Students ----------
  const addStudent = (student) => {
    const id = `s${Date.now()}`
    setStudentsList((prev) => [
      {
        id,
        courses: 0,
        progress: 0,
        status: 'active',
        ...student,
      },
      ...prev,
    ])
    return id
  }

  const updateStudent = (id, updates) => {
    setStudentsList((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  const deleteStudent = (id) => {
    setStudentsList((prev) => prev.filter((s) => s.id !== id))
  }

  const value = {
    courses,
    homeworks,
    quizzes,
    liveLessons: mock.liveLessons,
    certificates: mock.certificates,
    weeklyProgress: mock.weeklyProgress,
    skillRadar: mock.skillRadar,
    adminStats: mock.adminStats,
    enrollmentTrend: mock.enrollmentTrend,
    courseDistribution: mock.courseDistribution,
    studentsList,
    aiTeacherSuggestions: mock.aiTeacherSuggestions,
    aiChatSuggestions: mock.aiChatSuggestions,
    toggleLessonDone,
    submitHomework,
    gradeHomework,
    addCourse,
    editCourse,
    deleteCourse,
    addLesson,
    editLesson,
    deleteLesson,
    addQuiz,
    editQuiz,
    deleteQuiz,
    addStudent,
    updateStudent,
    deleteStudent,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => useContext(DataContext)
