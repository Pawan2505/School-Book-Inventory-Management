import api from "./api";

export const getBookSets = (params) =>
  api.get("/book-set", { params });

export const getBookSetById = (id) =>
  api.get(`/book-set/${id}`);

export const createBookSet = (data) =>
  api.post("/book-set/create", data);

export const updateBookSet = (id, data) =>
  api.put(`/book-set/${id}`, data);

export const deleteBookSet = (id) =>
  api.delete(`/book-set/${id}`);
