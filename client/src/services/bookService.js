import api from "./api";

export const getBooks = () => api.get("/books");
