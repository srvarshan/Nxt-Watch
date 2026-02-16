import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Trending from './pages/Trending/Trending';
import Gaming from './pages/Gaming/Gaming';
import SavedVideos from './pages/SavedVideos/SavedVideos';
import VideoDetails from './pages/VideoDetails/VideoDetails';

const ProtectedRoute = ({ element }) => {
  const token = Cookies.get('jwt_token');
  return token ? element : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute element={<Home />} />} />
        <Route path="/trending" element={<ProtectedRoute element={<Trending />} />} />
        <Route path="/gaming" element={<ProtectedRoute element={<Gaming />} />} />
        <Route path="/saved-videos" element={<ProtectedRoute element={<SavedVideos />} />} />
        <Route path="/videos/:id" element={<ProtectedRoute element={<VideoDetails />} />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
