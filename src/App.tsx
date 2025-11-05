import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import FlashMessage from './components/FlashMessage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import './App.css';
import { useCurrentUserStore } from './modules/auth/current-user.store';
import { authRepository } from './modules/auth/auth.repository';
import { useEffect, useState } from 'react';

function App() {
  const { setCurrentUser } = useCurrentUserStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const user = await authRepository.getCurrentUser();
      setCurrentUser(user);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return null;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FlashMessage />
    </BrowserRouter>
  );
}

export default App;
