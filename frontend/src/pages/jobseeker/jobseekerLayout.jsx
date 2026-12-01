import { Link, Outlet } from "react-router-dom";

function JobSeekerLayout() {
    return (
        <div>
            <nav>
                <Link to={"/jobseekerlayout/dashboard"}>Dashboard</Link>{" "}
                <Link to={"/jobseekerlayout/jobs"}>Browse Jobs</Link>{" "}
                <Link to={"/jobseekerlayout/applications"}>Applications</Link>{" "}
                <Link to={"/login"}>Logout</Link>
            </nav>
            <Outlet/>
        </div>
    );
}

export default JobSeekerLayout;