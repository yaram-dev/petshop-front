import { AXIOS } from "../service";

const RotasProtegidas = ({ children }) => {
    const token = sessionStorage.getItem("token");
    AXIOS.defaults.headers.common.Authorization = token ? `Bearer ${token}` : null;

    AXIOS.defaults.headers.common['Content-Type'] = 'application/json';
    AXIOS.interceptors.response.use(
        function (response) {
            // Any status code that lie within the range of 2xx cause this function to trigger
            // Do something with response data
            if (response.status === 401) {
                sessionStorage.removeItem("token");
                window.location.href = "/";
            }
            return response;
        },
        function (error) {
            // Any status codes that falls outside the range of 2xx cause this function to trigger
            // Do something with response error
            if (error.response && error.response.status === 401) {
                sessionStorage.removeItem("token");
                window.location.href = "/";
            }
            return Promise.reject(error);
        }
    );
    return token ? children : window.location.href = "/";
}

export default RotasProtegidas;