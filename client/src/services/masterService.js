import api from "./api";

export const getBoards = () => api.get("/master/board");
export const getMediums = () => api.get("/master/medium");
export const getClasses = () => api.get("/master/class");
export const getYears = () => api.get("/master/academic-year");
