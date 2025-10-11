import './App.css';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import AuthProvider from "./context/AuthContext";
import {ToastContainer} from "react-toastify";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./components/NotFound";
import {Home} from "./pages/Home";
import ProfileCard from "./components/ProfileCard";
import LoginPage from "./pages/LoginPage";
import AddProjectForm from "./pages/AddProjectForm";
import PrivateRoutes from "./components/ProtectedRoute";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="colored"
                />
                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        {/*<Route path="/about" element={<About/>}/>*/}
                        {/*<Route path="/service" element={<Service/>}/>*/}
                        <Route path="/resume" element={<ProfileCard/>}/>
                        <Route path="/projects" element={<ProjectsPage/>}/>
                        {/*<Route path="/contact" element={<ContactUs/>}/>*/}
                        {/*<Route path="/profile/:id" element={<UserProfile/>}/>*/}
                        {/*<Route path="/update" element={<ResumeUpdateForm/>}/>*/}
                        <Route path="/login" element={<LoginPage/>}/>
                        {/*<Route path="/register" element={<Register/>}/>*/}
                        {/*<Route path="/problems" element={<SolutionsPage/>}/>*/}
                        <Route path="/user" element={<PrivateRoutes/>}>
                            <Route path="add-project" element={<AddProjectForm/>}/>
                            {/*    <Route path="add-resume" element={<AddResumeForm/>}/>*/}
                            {/*    <Route path="resume-table" element={<ResumeListsComponent/>}/>*/}
                            {/*    <Route path="resume-uploader" element={<ResumeUploader/>}/>*/}
                            {/*    <Route path="add-problem" element={<AddProblemForm/>}/>*/}
                        </Route>
                        <Route path="*" element={<NotFound/>}/>
                    </Routes>
                </ErrorBoundary>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
