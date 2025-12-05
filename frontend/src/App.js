import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { getTheme } from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import MotionPage from './components/MotionPage';
import Login from './pages/Login';
import LandingPage from './pages/common/LandingPage';
import StudentDashboard from './pages/student/Dashboard';
import TeacherDashboard from './pages/teacher/Dashboard';
import CourseCatalog from './pages/teacher/Courses';
import CourseDetail from './pages/teacher/CourseDetail';
import CalendarPage from './pages/CalendarPage';
import MessagesPage from './pages/MessagesPage';
import ProfilePage from './pages/ProfilePage';
import PaymentsPage from './pages/PaymentsPage';
import LeaderboardPage from './pages/student/Leaderboard';
import BadgesPage from './pages/student/Badges';
import AssignmentsPage from './pages/student/Assignments';
import QuizzesPage from './pages/student/Quizzes';
import StaffDashboard from './pages/StaffDashboard';
import MyCoursesPage from './pages/student/MyCourses';
import SettingsPage from './pages/admin/Settings';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return user ? children : <Navigate to="/login" />;
};

const RoleGate = ({ roles, children }) => {
  const { user } = useAuth();
  if (!user) return null;
  return roles.includes(user.role) ? children : <Navigate to="/" />;
};

const DashboardRouter = () => {
  const { user } = useAuth();
  if (!user) return null;
  
  if (user.role === 'teacher' || user.role === 'admin') {
    return <TeacherDashboard user={user} />;
  }
  return <StudentDashboard user={user} />;
};

function App() {
  const [mode, setMode] = React.useState(() => {
    try { return localStorage.getItem('mode') || 'light'; } catch { return 'light'; }
  });
  const theme = React.useMemo(() => getTheme(mode), [mode]);
  const toggleMode = React.useCallback(() => {
    setMode(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('mode', next); } catch {}
      return next;
    });
  }, []);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage toggleMode={toggleMode} mode={mode} />} />
            <Route path="/login" element={<Login />} />
            {/* Authenticated app shell */}
            <Route path="/app" element={<Layout toggleMode={toggleMode} mode={mode} />}>
                <Route index element={
                  <PrivateRoute>
                    <MotionPage keyId="dashboard">
                      <DashboardRouter />
                    </MotionPage>
                  </PrivateRoute>
                } />
              {/* Teacher-only */}
              <Route path="courses" element={
                <PrivateRoute>
                  <RoleGate roles={["teacher","admin"]}>
                      <MotionPage keyId="courses">
                        <CourseCatalog />
                      </MotionPage>
                  </RoleGate>
                </PrivateRoute>
              } />
              <Route path="courses/:id" element={
                <PrivateRoute>
                  <RoleGate roles={["teacher","admin"]}>
                      <MotionPage keyId="course-detail">
                        <CourseDetail />
                      </MotionPage>
                  </RoleGate>
                </PrivateRoute>
              } />
                            <Route path="my-courses" element={<PrivateRoute><MotionPage keyId="my-courses"><MyCoursesPage /></MotionPage></PrivateRoute>} />
                            <Route path="assignments" element={<PrivateRoute><MotionPage keyId="assignments"><AssignmentsPage /></MotionPage></PrivateRoute>} />
                            <Route path="quizzes" element={<PrivateRoute><MotionPage keyId="quizzes"><QuizzesPage /></MotionPage></PrivateRoute>} />
                            <Route path="badges" element={<PrivateRoute><MotionPage keyId="badges"><BadgesPage /></MotionPage></PrivateRoute>} />
                            <Route path="leaderboard" element={<PrivateRoute><MotionPage keyId="leaderboard"><LeaderboardPage /></MotionPage></PrivateRoute>} />
                            <Route path="calendar" element={<PrivateRoute><MotionPage keyId="calendar"><CalendarPage /></MotionPage></PrivateRoute>} />
                            <Route path="messages" element={<PrivateRoute><MotionPage keyId="messages"><MessagesPage /></MotionPage></PrivateRoute>} />
                            <Route path="profile" element={<PrivateRoute><MotionPage keyId="profile"><ProfilePage /></MotionPage></PrivateRoute>} />
                            <Route path="payments" element={<PrivateRoute><MotionPage keyId="payments"><PaymentsPage /></MotionPage></PrivateRoute>} />
              {/* Legacy duplicates below can be removed; keeping for safety */}
              <Route path="calendar" element={
                <PrivateRoute>
                  <CalendarPage />
                </PrivateRoute>
              } />
              <Route path="messages" element={
                <PrivateRoute>
                  <MessagesPage />
                </PrivateRoute>
              } />
              <Route path="profile" element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              } />
              <Route path="payments" element={
                <PrivateRoute>
                  <PaymentsPage />
                </PrivateRoute>
              } />
              <Route path="leaderboard" element={
                <PrivateRoute>
                  <LeaderboardPage />
                </PrivateRoute>
              } />
              <Route path="badges" element={
                <PrivateRoute>
                  <BadgesPage />
                </PrivateRoute>
              } />
              <Route path="assignments" element={
                <PrivateRoute>
                  <AssignmentsPage />
                </PrivateRoute>
              } />
              <Route path="quizzes" element={
                <PrivateRoute>
                  <QuizzesPage />
                </PrivateRoute>
              } />
              <Route path="my-courses" element={
                <PrivateRoute>
                  <MyCoursesPage />
                </PrivateRoute>
              } />
              <Route path="staff" element={
                <PrivateRoute>
                  <RoleGate roles={["staff","admin"]}>
                      <MotionPage keyId="staff">
                        <StaffDashboard />
                      </MotionPage>
                  </RoleGate>
                </PrivateRoute>
              } />
              <Route path="settings" element={
                <PrivateRoute>
                  <RoleGate roles={["admin"]}>
                      <MotionPage keyId="settings">
                        <SettingsPage />
                      </MotionPage>
                  </RoleGate>
                </PrivateRoute>
              } />
            </Route>
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
