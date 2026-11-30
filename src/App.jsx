import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Favourites from './pages/Favourites'
import Login from "./pages/Login"
import Register from "./pages/Register"
import './index.css'
import { Routes, Route } from "react-router-dom"
import MyLibrary from './pages/MyLibrary'
import RequireAuth from './components/RequireAuth'
import LoginPrompt from './components/LoginPrompt'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

function App(){

    return (
        <>
            <Navbar/>
            <LoginPrompt/>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/movie/:id" element={<MovieDetails/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/favourites" element={<RequireAuth><Favourites /></RequireAuth>} />
                <Route path="/library" element={<RequireAuth><MyLibrary /></RequireAuth>} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
            </Routes>
        </>
    )
}

export default App
