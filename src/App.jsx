import './App.css'
import Navigation from "./components/navigation/Navigation.jsx";
import BlogsOverview from "./pages/blogOverview/BlogsOverview.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import NewPost from "./pages/newPost/NewPost.jsx";
import NotFound from "./pages/notFound/NotFound.jsx";
import {Routes, Route} from "react-router-dom";
import BlogPost from "./pages/blogPost/BlogPost.jsx";

function App() {
    return (
        <>
            <Navigation />
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/blogs" element={<BlogsOverview/>}/>
                <Route path="/newpost" element={<NewPost/>}/>
                <Route path="*" element={<NotFound/>}/>
                <Route path="/blogs/:id" element={<BlogPost/>}/>
            </Routes>

        </>
    );
}

export default App
