import { Outlet } from "react-router-dom";

import { DashboardShell, DashboardBody, DashboardMain } from "./Layouts.styled";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";


const DashboardLayout = () => {
    return (
        <DashboardShell>

            <Navbar />

            <DashboardBody>

                <Sidebar />

                <DashboardMain>
                    <Outlet />
                </DashboardMain>

            </DashboardBody>

        </DashboardShell>
    );
};

export default DashboardLayout;
