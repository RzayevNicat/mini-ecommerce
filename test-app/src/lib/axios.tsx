import axios from "axios";
import { Alerts } from "../components/templates/Alert/alert";

export const apiClient = axios.create({
    baseURL: 'http://localhost:3000'
})
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      // Redirect to custom 404 page
      window.location.href = "/404"; 
      // və ya navigate istifadə etmək üçün: import { useNavigate } istifadə etməlisən hook içində
    }
    return Promise.reject(error);
  }
);