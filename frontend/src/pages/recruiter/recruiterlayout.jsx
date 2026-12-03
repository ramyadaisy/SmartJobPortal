import { Link, Outlet } from "react-router-dom";

function RecruiterLayout() {
    return (
        <div>
            <nav>
                <Link to={"/recruiterlayout/dashboard"}>Dashboard</Link>{" "}
                <Link to={"/recruiterlayout/postjob"}>Post Job</Link>{" "}
                <Link to={"/recruiterlayout/applicants"}>Applicants</Link>{" "}
                <Link to={"/recruiterlogin"}>Logout</Link>
            </nav>
            <Outlet/>
        </div>
    );
}

export default RecruiterLayout;