import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import {motion} from 'framer-motion';
import PostList from "./components/Posts/PostList/PostList";
import Login from './components/Auth/Login/Login';
import Register from './components/Auth/Register/Register';
import "./styles/global.css";
import ProtectedRoutes from "../src/ProtectedRoutes";
import PostEditor from "./components/Posts/PostEditor/PostEditor";
import PostDetail from "./components/Posts/PostDetails/PostDetails";


function App() {
  return (
    <div className="app-root">
        <Navbar />
        <motion.main
          initial={{opacity:0, y:10}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.45}}
          className="main-container"
        >
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/create"
              element={
                <ProtectedRoutes>
                  <PostEditor />
                 </ProtectedRoutes>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
    </div>
  );
}

export default App;
