import "./App.css"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./pages/jobseeker/login"
import Register from "./pages/jobseeker/register"
import Dashboard from "./pages/jobseeker/dashboard"
import BrowseJobs from "./pages/jobseeker/browseJobs"
import Applications from "./pages/jobseeker/applications"
import RecruiterLogin from "./pages/recruiter/recruiterlogin"
import RecruiterRegister from "./pages/recruiter/register"
import RecruiterLayout from "./pages/recruiter/recruiterlayout"
import RecruiterDashboard from "./pages/recruiter/dashboard"
import Postjob from "./pages/recruiter/postjob"
import Applicants from "./pages/recruiter/applicants"
import JobSeekerLayout from "./pages/jobseeker/jobseekerLayout";

function App(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/jobs" element={<BrowseJobs/>}/>
            <Route path="/applications" element={<Applications/>}/>
            <Route path="/jobseekerlayout" element={<JobSeekerLayout/>}>
                <Route path="dashboard" element={<Dashboard/>}/>
                <Route path="jobs" element={<BrowseJobs/>}/>
                 <Route path="applications" element={<Applications/>}/>
            </Route>
            <Route path="/recruiterlogin" element={<RecruiterLogin/>}/>
            <Route path="/recruiterregister" element={<RecruiterRegister/>}/>
            <Route path="/recruiterlayout" element={<RecruiterLayout/>}>
                <Route path="dashboard" element={<RecruiterDashboard/>}/>
                <Route path="postjob" element={<Postjob/>}/>
                <Route path="applicants" element={<Applicants/>}/>
            </Route>
        </Routes>
        </BrowserRouter>
    )
}
export default App;
