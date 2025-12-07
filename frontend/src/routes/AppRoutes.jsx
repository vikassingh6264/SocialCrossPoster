import { Routes, Route } from 'react-router-dom'
import Landing from '../pages/Landing'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Settings from '../pages/Settings'
import CreatePost from '../pages/CreatePost'
import PostHistory from '../pages/PostHistory'
import PrivateRoute from '../components/PrivateRoute'

function AppRoutes() {
  return (
    <Routes>
      {/* Public Home Page - Always accessible */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes - Require authentication */}
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/create-post" 
        element={
          <PrivateRoute>
            <CreatePost />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/history" 
        element={
          <PrivateRoute>
            <PostHistory />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <PrivateRoute>
            <Settings />
          </PrivateRoute>
        } 
      />
    </Routes>
  )
}

export default AppRoutes
