import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import AppNavbar from './components/AppNavbar';

import RegistrationForm from './components/RegistrationForm';

import Home from './pages/Home';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Registration Page */}
        <Route
          path="/"
          element={<RegistrationForm />}
        />

        {/* Home */}
        <Route
          path="/home"
          element={
            <>
              <AppNavbar />
              <Home />
            </>
          }
        />

        {/* Posts */}
        <Route
          path="/posts"
          element={
            <>
              <AppNavbar />
              <PostList />
            </>
          }
        />

        {/* Post Detail */}
        <Route
          path="/posts/:id"
          element={
            <>
              <AppNavbar />
              <PostDetail />
            </>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <>
              <AppNavbar />
              <About />
            </>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;