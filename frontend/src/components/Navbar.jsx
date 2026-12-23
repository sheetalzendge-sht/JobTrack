
import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-5 flex flex-wrap justify-between items-center gap-3">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Track your job applications in one place.
        </p>
      </div>

      <div className="flex items-center gap-5">

        <button className="text-slate-500">
          <Bell size={22} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={32} />

          <div>
            <p className="text-sm font-semibold">
              Job Seeker
            </p>

            <p className="text-xs text-slate-500">
              User
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
