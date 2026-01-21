import api from "./api";

export const getDashboardCounts = async () => {
  const [bookSets, books, years] = await Promise.all([
    api.get("/book-set"),
    api.get("/books"),
    api.get("/master/academic-year")
  ]);

  return {
    totalBookSets: bookSets.data.data.length,
    totalBooks: books.data.data.length,
    totalYears: years.data.data.length
  };
};
