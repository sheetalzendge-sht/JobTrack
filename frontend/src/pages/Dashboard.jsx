
import { useEffect, useMemo, useState } from "react";

import {
  BriefcaseBusiness,
  CheckCircle,
  Clock,
  Users,
  Plus,
  Search,
  X,
  AlertCircle,
  Check
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ApplicationTable from "../components/ApplicationTable";
import ApplicationForm from "../components/ApplicationForm";

import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication
} from "../services/applicationService";

function Dashboard() {
  // Application data
  const [applications, setApplications] = useState([]);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // NEW: Job type filter state
  const [filterJobType, setFilterJobType] = useState("All");

  // API states
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Notification states
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch applications from backend
  const fetchApplications = async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      }

      setError("");

      const data = await getApplications();

      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.message ||
        "Unable to load applications. Please check your backend."
      );
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  };

  // Fetch data when dashboard loads
  useEffect(() => {
    let isMounted = true;

    const loadApplications = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getApplications();

        if (isMounted) {
          setApplications(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message ||
            "Unable to load applications. Please check your backend."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => {
      isMounted = false;
    };
  }, []);

  // Open add application form
  const openAddForm = () => {
    setEditingApplication(null);
    setError("");
    setMessage("");
    setShowForm(true);
  };

  // Open edit application form
  const handleEdit = (application) => {
    setEditingApplication(application);
    setError("");
    setMessage("");
    setShowForm(true);
  };

  // Close form
  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingApplication(null);
  };

  // Add or update application
  const handleSave = async (formData) => {
    if (saving) return;

    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (editingApplication) {
        await updateApplication(editingApplication._id, formData);
        setMessage("Application updated successfully!");
      } else {
        await addApplication(formData);
        setMessage("Application added successfully!");
      }

      setShowForm(false);
      setEditingApplication(null);

      await fetchApplications(false);
    } catch (err) {
      setError(err.message || "Unable to save application.");
    } finally {
      setSaving(false);
    }
  };

  // Delete application
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setError("");
      setMessage("");

      await deleteApplication(id);

      setMessage("Application deleted successfully!");

      await fetchApplications(false);
    } catch (err) {
      setError(err.message || "Unable to delete application.");
    } finally {
      setDeletingId(null);
    }
  };

  // Dashboard statistics
  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  // Search, status and job type filtering
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        (app.company || "").toLowerCase().includes(searchText) ||
        (app.position || "").toLowerCase().includes(searchText);

      const matchesStatus =
        filterStatus === "All" ||
        app.status === filterStatus;

      const matchesJobType =
        filterJobType === "All" ||
        app.jobType === filterJobType;

      return matchesSearch && matchesStatus && matchesJobType;
    });
  }, [applications, search, filterStatus, filterJobType]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Navbar />

        <div className="p-4 sm:p-6 lg:p-8">

          {/* Welcome section */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                Welcome to JobTrack!
              </h1>

              <p className="text-slate-500 mt-1">
                Manage your job applications easily.
              </p>
            </div>

            <button
              type="button"
              onClick={openAddForm}
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-3 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <Plus size={20} />
              Add Application
            </button>
          </div>

          {/* Error notification */}
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-lg bg-red-50 border border-red-200 text-red-700 p-4"
            >
              <AlertCircle size={20} className="shrink-0 mt-0.5" />

              <p className="flex-1 text-sm">{error}</p>

              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Close error message"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Success notification */}
          {message && (
            <div
              role="status"
              className="mb-5 flex items-center gap-3 rounded-lg bg-green-50 border border-green-200 text-green-700 p-4"
            >
              <Check size={20} />

              <p className="flex-1 text-sm">{message}</p>

              <button
                type="button"
                onClick={() => setMessage("")}
                aria-label="Close success message"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            <StatCard
              title="Total Applications"
              value={total}
              icon={<BriefcaseBusiness size={24} />}
              color="bg-blue-100 text-blue-600"
            />

            <StatCard
              title="Applied"
              value={applied}
              icon={<Clock size={24} />}
              color="bg-yellow-100 text-yellow-600"
            />

            <StatCard
              title="Interviews"
              value={interviews}
              icon={<Users size={24} />}
              color="bg-purple-100 text-purple-600"
            />

            <StatCard
              title="Selected"
              value={selected}
              icon={<CheckCircle size={24} />}
              color="bg-green-100 text-green-600"
            />
          </div>

          {/* Applications section */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">

            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">

              <h2 className="text-lg font-bold text-slate-800">
                My Applications
              </h2>

              <div className="flex flex-col sm:flex-row gap-3">

                {/* Search */}
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search company or role"
                    aria-label="Search applications"
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Status filter */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  aria-label="Filter applications by status"
                  className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Status</option>
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Offer">Offer</option>
                </select>

                {/* NEW: Job type filter */}
                <select
                  value={filterJobType}
                  onChange={(e) => setFilterJobType(e.target.value)}
                  aria-label="Filter applications by job type"
                  className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Job Types</option>
                  <option value="Internship">Internship</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                </select>

              </div>
            </div>

            {/* Loading state */}
            {loading ? (
              <div className="text-center p-10">
                <p className="text-slate-500">
                  Loading applications...
                </p>
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="text-center py-12">
                <BriefcaseBusiness
                  size={40}
                  className="mx-auto text-slate-300 mb-3"
                />

                <h3 className="font-semibold text-slate-700">
                  No applications found
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {search || filterStatus !== "All" || filterJobType !== "All"
                    ? "Try changing your search or filter."
                    : "Start by adding your first job application."}
                </p>
              </div>
            ) : (
              <ApplicationTable
                applications={filteredApplications}
                onEdit={handleEdit}
                onDelete={handleDelete}
                deletingId={deletingId}
              />
            )}

          </div>
        </div>
      </main>

      {/* Add/Edit form */}
      {showForm && (
        <ApplicationForm
          onSubmit={handleSave}
          onCancel={closeForm}
          initialData={editingApplication}
          saving={saving}
        />
      )}

      {/* Saving notification */}
      {saving && (
        <div
          role="status"
          className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg z-50"
        >
          Saving application...
        </div>
      )}

    </div>
  );
}

export default Dashboard;
