
import { Pencil, Trash2 } from "lucide-react";

function ApplicationTable({
  applications,
  onEdit,
  onDelete
}) {

  const getStatusColor = (status) => {
    const colors = {
      Applied: "bg-blue-100 text-blue-700",
      "Under Review": "bg-yellow-100 text-yellow-700",
      Interview: "bg-purple-100 text-purple-700",
      Selected: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Offer: "bg-emerald-100 text-emerald-700"
    };

    return colors[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">

      <table className="w-full text-left">

        <thead className="bg-slate-50 text-slate-500 text-sm">

          <tr>
            <th className="p-4">Company</th>
            <th className="p-4">Position</th>
            <th className="p-4">Location</th>
            <th className="p-4">Status</th>
            <th className="p-4">Applied Date</th>
            <th className="p-4">Actions</th>
          </tr>

        </thead>

        <tbody>

          {applications.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                className="text-center p-10 text-slate-500"
              >
                No applications found.
              </td>
            </tr>
          ) : (

            applications.map((app) => (

              <tr
                key={app._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4 font-semibold">
                  {app.company}
                </td>

                <td className="p-4">
                  {app.position}
                </td>

                <td className="p-4">
                  {app.location}
                </td>

                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>

                <td className="p-4 text-sm">
                  {new Date(app.appliedDate).toLocaleDateString()}
                </td>

                <td className="p-4">

                  <div className="flex gap-3">

                    <button
                      onClick={() => onEdit(app)}
                      className="text-blue-600"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => onDelete(app._id)}
                      className="text-red-600"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default ApplicationTable;
