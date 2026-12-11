const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export function apiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

export function queryString(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, value);
    }
  });

  const query = searchParams.toString();

  return query ? `?${query}` : "";
}

export const API_ENDPOINTS = {
  HOSPITAL_REGISTER: `${API_BASE_URL}/api/hospital/register`,
  HOSPITAL_LOGIN: `${API_BASE_URL}/api/hospital/login`,
  HOSPITAL_OTP_VERIFY: `${API_BASE_URL}/api/hospital/otp/verify`,
  HOSPITAL_OTP_RESEND: `${API_BASE_URL}/api/hospital/otp/resend`,
  HOSPITAL_FORGOT_PASSWORD: `${API_BASE_URL}/api/hospital/password/forgot`,
  HOSPITAL_RESET_PASSWORD: `${API_BASE_URL}/api/hospital/password/reset`,
  HOSPITAL_LOGOUT: `${API_BASE_URL}/api/hospital/logout`,
  HOSPITAL_PROFILE: `${API_BASE_URL}/api/hospitals/me`,
  HOSPITAL_PREFERENCES: `${API_BASE_URL}/api/hospitals/me/preferences`,
  HOSPITAL_CHANGE_PASSWORD: `${API_BASE_URL}/api/hospitals/me/password`,
};

export default API_BASE_URL;
