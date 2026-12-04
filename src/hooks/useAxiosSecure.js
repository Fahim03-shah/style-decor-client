import { useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { auth } from "../firebase/firebase.config";
import useAuth from "./useAuth";

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach a fresh Firebase ID token to every secure request
axiosSecure.interceptors.request.use(async (config) => {
  const current = auth.currentUser;
  if (current) {
    const token = await current.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Axios instance that attaches the Firebase ID token (JWT) to every request
 * and logs the user out on 401/403 responses.
 */
const useAxiosSecure = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const resInterceptor = axiosSecure.interceptors.response.use(
      (res) => res,
      async (error) => {
        const status = error.response?.status;
        if (status === 401) {
          await logout();
          navigate("/login");
        } else if (status === 403 && error.response?.data?.message === "Forbidden access") {
          navigate("/dashboard");
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSecure.interceptors.response.eject(resInterceptor);
    };
  }, [logout, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;
