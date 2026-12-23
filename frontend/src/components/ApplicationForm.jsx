
import { useEffect, useState } from "react";

const emptyForm = {
  company: "",
  position: "",
  location: "",
  jobType: "Internship",
  status: "Applied",
  notes: "",
  jobLink: ""
};

function ApplicationForm({
  onSubmit,
  onCancel,
  initialData,
  saving = false
}) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Populate form when adding or editing an application
  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || "",
        position: initialData.position || "",
        location: initialData.location || "",
        jobType: initialData.jobType || "Internship",
        status: initialData.status || "Applied",
        notes: initialData.notes || "",
        jobLink: initialData.jobLink || ""
      });
    } else {
      setFormData({ ...emptyForm });
    }

    setErrors({});
  }, [initialData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    // Clear the error for the field being edited
    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    const company = formData.company.trim();
    const position = formData.position.trim();

    if (!company) {
      newErrors.company = "Company name is required.";
    } else if (company.length > 100) {
      newErrors.company = "Company name cannot exceed 100 characters.";
    }

    if (!position) {
      newErrors.position = "Job position is required.";
    } else if (position.length > 100) {
      newErrors.position = "Job position cannot exceed 100 characters.";
    }

    if (formData.location.trim().length > 100) {
      newErrors.location = "Location cannot exceed 100 characters.";
    }

    if (formData.notes.length > 1000) {
      newErrors.notes = "Notes cannot exceed 1000 characters.";
    }

    if (formData.jobLink.trim()) {
      try {
        const url = new URL(formData.jobLink.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          newErrors.jobLink = "Please enter a valid HTTP or HTTPS URL.";
        }
      } catch {
        newErrors.jobLink = "Please enter a valid URL.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (saving) return;

    if (!validateForm()) return;

    const cleanedData = {
      company: formData.company.trim(),
      position: formData.position.trim(),
      location: formData.location.trim(),
      jobType: formData.jobType,
      status: formData.status,
      notes: formData.notes.trim(),
      jobLink: formData.jobLink.trim()
    };

    onSubmit(cleanedData);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-3 sm:p-4 z-50">

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white w-full max-w-xl rounded-xl p-5 sm:p-7 space-y-4 max-h-[90vh] overflow-y-auto shadow-xl"
      >

        {/* Form heading */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">
            {initialData
              ? "Edit Job Application"
              : "Add Job Application"}
          </h2>

          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            aria-label="Close form"
            className="text-slate-500 hover:text-slate-800 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {/* Company name */}
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium mb-1"
          >
            Company Name *
          </label>

          <input
            id="company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company name"
            maxLength={100}
            disabled={saving}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          {errors.company && (
            <p id="company-error" className="text-red-600 text-sm mt-1">
              {errors.company}
            </p>
          )}
        </div>

        {/* Job position */}
        <div>
          <label
            htmlFor="position"
            className="block text-sm font-medium mb-1"
          >
            Job Position *
          </label>

          <input
            id="position"
            name="position"
            type="text"
            value={formData.position}
            onChange={handleChange}
            placeholder="Job position"
            maxLength={100}
            disabled={saving}
            aria-invalid={Boolean(errors.position)}
            aria-describedby={errors.position ? "position-error" : undefined}
            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          {errors.position && (
            <p id="position-error" className="text-red-600 text-sm mt-1">
              {errors.position}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium mb-1"
          >
            Location
          </label>

          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Mumbai"
            maxLength={100}
            disabled={saving}
            aria-invalid={Boolean(errors.location)}
            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          {errors.location && (
            <p className="text-red-600 text-sm mt-1">
              {errors.location}
            </p>
          )}
        </div>

        {/* Job type and status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          <div>
            <label
              htmlFor="jobType"
              className="block text-sm font-medium mb-1"
            >
              Job Type
            </label>

            <select
              id="jobType"
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              disabled={saving}
              className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
            >
              <option value="Internship">Internship</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="status"
              className="block text-sm font-medium mb-1"
            >
              Status
            </label>

            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={saving}
              className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
            >
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
              <option value="Offer">Offer</option>
            </select>
          </div>

        </div>

        {/* Job link */}
        <div>
          <label
            htmlFor="jobLink"
            className="block text-sm font-medium mb-1"
          >
            Job Link
          </label>

          <input
            id="jobLink"
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            placeholder="https://example.com"
            disabled={saving}
            aria-invalid={Boolean(errors.jobLink)}
            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          {errors.jobLink && (
            <p className="text-red-600 text-sm mt-1">
              {errors.jobLink}
            </p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label
            htmlFor="notes"
            className="block text-sm font-medium mb-1"
          >
            Notes
          </label>

          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes"
            maxLength={1000}
            rows={3}
            disabled={saving}
            aria-invalid={Boolean(errors.notes)}
            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
          />

          <p className="text-xs text-slate-400 text-right mt-1">
            {formData.notes.length}/1000 characters
          </p>

          {errors.notes && (
            <p className="text-red-600 text-sm mt-1">
              {errors.notes}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">

          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving
              ? "Saving..."
              : initialData
                ? "Update Application"
                : "Save Application"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default ApplicationForm;
