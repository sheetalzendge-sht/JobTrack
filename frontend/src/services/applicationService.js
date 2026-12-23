
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json"
    }
});

// Handle API errors consistently
const handleApiError = (error) => {

    if (error.response) {
        throw new Error(
            error.response.data.message ||
            "Server returned an error"
        );
    }

    if (error.request) {
        throw new Error(
            "Unable to connect to server. Please check your connection."
        );
    }

    throw new Error(error.message || "Something went wrong");
};


// GET all applications
export const getApplications = async () => {
    try {
        const response = await API.get("/applications");
        return response.data.data;
    } catch (error) {
        handleApiError(error);
    }
};


// CREATE application
export const addApplication = async (data) => {
    try {
        const response = await API.post("/applications", data);
        return response.data.data;
    } catch (error) {
        handleApiError(error);
    }
};


// UPDATE application
export const updateApplication = async (id, data) => {
    try {
        const response = await API.put(
            `/applications/${id}`,
            data
        );

        return response.data.data;
    } catch (error) {
        handleApiError(error);
    }
};


// DELETE application
export const deleteApplication = async (id) => {
    try {
        const response = await API.delete(
            `/applications/${id}`
        );

        return response.data;
    } catch (error) {
        handleApiError(error);
    }
};
