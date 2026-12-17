/**
 * App layout and routes.
 * The navbar and footer appear on every page; the page in between changes with the URL.
 */
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

// Layout components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import AdminRoute from './components/AdminRoute'

// Public pages
import Home from './pages/Home'
const About = lazy(() => import('./pages/About'))
const Projects = lazy(() => import('./pages/Projects'))
const Education = lazy(() => import('./pages/Education'))
const Services = lazy(() => import('./pages/Services'))
const Contact = lazy(() => import('./pages/Contact'))
const Signin = lazy(() => import('./pages/Signin'))
const Signup = lazy(() => import('./pages/Signup'))
const ProjectForm = lazy(() => import('./pages/ProjectForm'))
const QualificationForm = lazy(() => import('./pages/QualificationForm'))
const Messages = lazy(() => import('./pages/Messages'))

import './App.css'

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <main>
        <Suspense fallback={<p className="container">Loading...</p>}>
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin-only pages */}
            <Route
              path="/projects/new"
              element={<AdminRoute><ProjectForm /></AdminRoute>}
            />
            <Route
              path="/projects/:projectId/edit"
              element={<AdminRoute><ProjectForm /></AdminRoute>}
            />
            <Route
              path="/education/new"
              element={<AdminRoute><QualificationForm /></AdminRoute>}
            />
            <Route
              path="/education/:qualificationId/edit"
              element={<AdminRoute><QualificationForm /></AdminRoute>}
            />
            <Route
              path="/messages"
              element={<AdminRoute><Messages /></AdminRoute>}
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  )
}

export default App
