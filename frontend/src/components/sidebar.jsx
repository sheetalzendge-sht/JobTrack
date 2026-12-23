
import {
    LayoutDashboard,
    BriefcaseBusiness,
    CalendarDays,
    Settings,
    LogOut
} from "lucide-react";

function Sidebar() {

    return (
        <aside className="w-full md:w-64 md:min-h-screen bg-slate-900 text-white p-4 md:p-6 shrink-0">

            <h1 className="text-xl md:text-2xl font-bold mb-5 md:mb-10">
                JobTrack
            </h1>

            <nav className="flex md:flex-col gap-2 overflow-x-auto">

                <a className="flex items-center gap-2 md:gap-3 bg-blue-600 p-3 rounded-lg whitespace-nowrap">
                    <LayoutDashboard size={20} />
                    Dashboard
                </a>

                <a className="flex items-center gap-2 md:gap-3 p-3 hover:bg-slate-800 rounded-lg whitespace-nowrap">
                    <BriefcaseBusiness size={20} />
                    Applications
                </a>

                <a className="flex items-center gap-2 md:gap-3 p-3 hover:bg-slate-800 rounded-lg whitespace-nowrap">
                    <CalendarDays size={20} />
                    Interviews
                </a>

                <a className="flex items-center gap-2 md:gap-3 p-3 hover:bg-slate-800 rounded-lg whitespace-nowrap">
                    <Settings size={20} />
                    Settings
                </a>

            </nav>

            <div className="hidden md:block mt-20">
                <button className="flex items-center gap-3 p-3">
                    <LogOut size={20} />
                    Logout
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;
