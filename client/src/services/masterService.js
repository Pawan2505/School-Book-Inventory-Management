import api from "./api";

// BOARD
export const getBoards = () => api.get("/master/board");

// MEDIUM
export const getMediums = () => api.get("/master/medium");

// CLASS
export const getClasses = () => api.get("/master/class");

// ACADEMIC YEAR

export const createAcademicYear = (data) =>
  api.post("/master/academic-year", data);


export const getAcademicYears = () =>
  api.get("/master/academic-year");

export const updateAcademicYear = (id, data) =>
  api.put(`/master/academic-year/${id}`, data);

export const deleteAcademicYear = (id) =>
  api.delete(`/master/academic-year/${id}`);
