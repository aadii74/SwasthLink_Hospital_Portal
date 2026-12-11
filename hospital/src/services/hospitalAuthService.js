import { API_ENDPOINTS } from "@/config/api";
import { apiRequest } from "@/lib/api/apiClient";

export async function registerHospital(formData) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_REGISTER, {
    method: "POST",
    body: formData,
  });
}

export async function loginHospital(credentials) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_LOGIN, {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export async function logoutHospital() {
  return apiRequest(API_ENDPOINTS.HOSPITAL_LOGOUT, {
    method: "POST",
  });
}

export async function verifyHospitalOtp(identifier, otp) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_OTP_VERIFY, {
    method: "POST",
    body: JSON.stringify({ identifier, otp }),
  });
}

export async function resendHospitalOtp(identifier) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_OTP_RESEND, {
    method: "POST",
    body: JSON.stringify({ identifier }),
  });
}

export async function requestPasswordReset(identifier) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_FORGOT_PASSWORD, {
    method: "POST",
    body: JSON.stringify({ identifier }),
  });
}

export async function resetHospitalPassword(identifier, otp, newPassword) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_RESET_PASSWORD, {
    method: "POST",
    body: JSON.stringify({ identifier, otp, newPassword }),
  });
}

export async function getHospitalProfile() {
  return apiRequest(API_ENDPOINTS.HOSPITAL_PROFILE);
}

export async function updateHospitalProfile(profile) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_PROFILE, {
    method: "PUT",
    body: JSON.stringify(profile),
  });
}

export async function getHospitalPreferences() {
  return apiRequest(API_ENDPOINTS.HOSPITAL_PREFERENCES);
}

export async function updateHospitalPreferences(preferences) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_PREFERENCES, {
    method: "PUT",
    body: JSON.stringify(preferences),
  });
}

export async function changeHospitalPassword(currentPassword, newPassword) {
  return apiRequest(API_ENDPOINTS.HOSPITAL_CHANGE_PASSWORD, {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}
