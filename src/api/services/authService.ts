import { axiosInstance } from "../axiosInstance";

type LoginRequestBody = {
  username: string;
  password: string;
};

/**
 * Admin login; caller should invoke `login()` from `@/src/utils/auth` on success.
 */
export function login(credentials: LoginRequestBody) {
  return axiosInstance
    .post<{ success: boolean; career_token?: string }>("/users/login", credentials)
    .then(({ data }) => {
      if (data.success && data.career_token) {
        localStorage.setItem("careerToken", data.career_token);
      } else {
        localStorage.removeItem("careerToken");
      }
      return data;
    });
}
