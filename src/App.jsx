import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import RoomList from './pages/RoomList';
import RoomDetail from './pages/RoomDetail';
import RoomCreate from './pages/RoomCreate';
import RoomEdit from './pages/RoomEdit';
import RoomResult from './pages/RoomResult';
import NotFound from './pages/NotFound';
import Layout from './components/Layout';
import AuthProvider from './context/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute';
import RoomJoin from './pages/RoomJoin';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/rooms" element={<RoomList />} />
              <Route path="/rooms/new" element={<RoomCreate />} />
              <Route path="/rooms/join" element={<RoomJoin />} />
              <Route path="/rooms/:id" element={<RoomDetail />} />
              <Route path="/rooms/:id/edit" element={<RoomEdit />} />
              <Route path="/rooms/:id/result" element={<RoomResult />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}