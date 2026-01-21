import api from "./api";

export const createBookSet = (data) =>
  api.post("/book-set/create", data);

export const getBookSets = (filters) =>
  api.get("/book-set", { params: filters });

export const getBookSetById = (id) =>
  api.get(`/book-set/${id}`);

export const updateBookSet = (id, data) =>
  api.put(`/book-set/${id}`, data);

export const deleteBookSet = (id) =>
  api.delete(`/book-set/${id}`);
