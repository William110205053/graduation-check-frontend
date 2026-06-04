import api from "./client";

export async function getCreditCheckResult() {
  const response = await api.get("/credit-check/me");
  return response.data;
}

export async function getCreditCheckSummary() {
  const response = await api.get("/credit-check/me/summary");
  return response.data;
}

export async function uploadStudentRecords(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/student-course-records/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}