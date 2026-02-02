import React, { useState, useMemo, createContext, useContext } from 'react';
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { getTheme } from './theme';
import DashboardLayout from './components/DashboardLayout';
import CourseListing from './pages/CourseListing';
import CourseDetail from './pages/CourseDetail';
import ProgressTracking from './pages/ProgressTracking';

export const ColorModeContext = createContext({ toggleColorMode: () => { } });

function App() {
  const [mode, setMode] = useState('dark');

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <DashboardLayout mode={mode}>
            <Routes>
              <Route path="/" element={<CourseListing />} />
              <Route path="/course/:id" element={<CourseDetail />} />
              <Route path="/progress" element={<ProgressTracking />} />
            </Routes>
          </DashboardLayout>
        </Router>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
