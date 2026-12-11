import { apiUrl, queryString } from "@/config/api";
import { apiRequest, downloadFile } from "@/lib/api/apiClient";

function listUrl(path, params) {
  return apiUrl(`${path}${queryString({ page: 0, size: 100, ...params })}`);
}

function idPath(id) {
  return encodeURIComponent(id);
}

export const patientsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/patients", params)),
  get: (id) => apiRequest(apiUrl(`/api/patients/${idPath(id)}`)),
  create: (patient) =>
    apiRequest(apiUrl("/api/patients"), {
      method: "POST",
      body: JSON.stringify(patient),
    }),
  update: (id, patient) =>
    apiRequest(apiUrl(`/api/patients/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(patient),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/patients/${idPath(id)}`), { method: "DELETE" }),
  stats: () => apiRequest(apiUrl("/api/patients/stats")),
};

export const doctorsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/doctors", params)),
  get: (id) => apiRequest(apiUrl(`/api/doctors/${idPath(id)}`)),
  create: (doctor) =>
    apiRequest(apiUrl("/api/doctors"), {
      method: "POST",
      body: JSON.stringify(doctor),
    }),
  update: (id, doctor) =>
    apiRequest(apiUrl(`/api/doctors/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(doctor),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/doctors/${idPath(id)}`), { method: "DELETE" }),
  stats: () => apiRequest(apiUrl("/api/doctors/stats")),
};

export const healthRecordsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/health-records", params)),
  get: (id) => apiRequest(apiUrl(`/api/health-records/${idPath(id)}`)),
  create: (record) =>
    apiRequest(apiUrl("/api/health-records"), {
      method: "POST",
      body: JSON.stringify(record),
    }),
  update: (id, record) =>
    apiRequest(apiUrl(`/api/health-records/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(record),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/health-records/${idPath(id)}`), {
      method: "DELETE",
    }),
  uploadDocument: (id, file) => {
    const body = new FormData();
    body.append("file", file);
    return apiRequest(apiUrl(`/api/health-records/${idPath(id)}/document`), {
      method: "POST",
      body,
    });
  },
  downloadDocument: (id) =>
    downloadFile(apiUrl(`/api/health-records/${idPath(id)}/document`)),
};

export const prescriptionsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/prescriptions", params)),
  get: (id) => apiRequest(apiUrl(`/api/prescriptions/${idPath(id)}`)),
  create: (prescription) =>
    apiRequest(apiUrl("/api/prescriptions"), {
      method: "POST",
      body: JSON.stringify(prescription),
    }),
  update: (id, prescription) =>
    apiRequest(apiUrl(`/api/prescriptions/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(prescription),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/prescriptions/${idPath(id)}`), {
      method: "DELETE",
    }),
};

export const labReportsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/lab-reports", params)),
  get: (id) => apiRequest(apiUrl(`/api/lab-reports/${idPath(id)}`)),
  create: (report) =>
    apiRequest(apiUrl("/api/lab-reports"), {
      method: "POST",
      body: JSON.stringify(report),
    }),
  update: (id, report) =>
    apiRequest(apiUrl(`/api/lab-reports/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(report),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/lab-reports/${idPath(id)}`), {
      method: "DELETE",
    }),
  uploadFile: (id, file) => {
    const body = new FormData();
    body.append("file", file);
    return apiRequest(apiUrl(`/api/lab-reports/${idPath(id)}/file`), {
      method: "POST",
      body,
    });
  },
  downloadFile: (id) =>
    downloadFile(apiUrl(`/api/lab-reports/${idPath(id)}/file`)),
};

export const imagingReportsApi = {
  list: (params = {}) => apiRequest(listUrl("/api/imaging-reports", params)),
  get: (id) => apiRequest(apiUrl(`/api/imaging-reports/${idPath(id)}`)),
  create: (report) =>
    apiRequest(apiUrl("/api/imaging-reports"), {
      method: "POST",
      body: JSON.stringify(report),
    }),
  update: (id, report) =>
    apiRequest(apiUrl(`/api/imaging-reports/${idPath(id)}`), {
      method: "PUT",
      body: JSON.stringify(report),
    }),
  remove: (id) =>
    apiRequest(apiUrl(`/api/imaging-reports/${idPath(id)}`), {
      method: "DELETE",
    }),
  uploadFile: (id, file) => {
    const body = new FormData();
    body.append("file", file);
    return apiRequest(apiUrl(`/api/imaging-reports/${idPath(id)}/file`), {
      method: "POST",
      body,
    });
  },
  downloadFile: (id) =>
    downloadFile(apiUrl(`/api/imaging-reports/${idPath(id)}/file`)),
};

export const permissionRequestsApi = {
  list: (params = {}) =>
    apiRequest(listUrl("/api/permission-requests", params)),
  approve: (id) =>
    apiRequest(apiUrl(`/api/permission-requests/${idPath(id)}/approve`), {
      method: "POST",
    }),
  reject: (id) =>
    apiRequest(apiUrl(`/api/permission-requests/${idPath(id)}/reject`), {
      method: "POST",
    }),
};

export const sharesApi = {
  list: (params = {}) => apiRequest(listUrl("/api/shares", params)),
  create: (share) =>
    apiRequest(apiUrl("/api/shares"), {
      method: "POST",
      body: JSON.stringify(share),
    }),
  revoke: (id) =>
    apiRequest(apiUrl(`/api/shares/${idPath(id)}/revoke`), {
      method: "POST",
    }),
};

export const auditLogsApi = {
  list: () => apiRequest(apiUrl("/api/audit-logs")),
};

export const notificationsApi = {
  list: (params = {}) =>
    apiRequest(listUrl("/api/notifications", { filter: "all", ...params })),
  unreadCount: () => apiRequest(apiUrl("/api/notifications/unread-count")),
  markRead: (id) =>
    apiRequest(apiUrl(`/api/notifications/${idPath(id)}/read`), {
      method: "PATCH",
    }),
  markAllRead: () =>
    apiRequest(apiUrl("/api/notifications/read-all"), { method: "POST" }),
};

export const reportsApi = {
  overview: () => apiRequest(apiUrl("/api/reports/overview")),
  visits: () => apiRequest(apiUrl("/api/reports/visits")),
  distribution: () => apiRequest(apiUrl("/api/reports/distribution")),
  departments: () => apiRequest(apiUrl("/api/reports/departments")),
  diagnoses: () => apiRequest(apiUrl("/api/reports/diagnoses")),
  events: () => apiRequest(apiUrl("/api/reports/events")),
};

export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename || "download";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
