const BookSet = require("../models/BookSet");
const BookSetItem = require("../models/BookSetItem");

// CREATE BOOK SET
exports.createBookSet = async (req, res) => {
  try {
    const { board_id, medium_id, class_id, year_id, set_name, books } = req.body;

    const bookSet = await BookSet.create({
      board_id,
      medium_id,
      class_id,
      year_id,
      set_name
    });

    for (let item of books) {
      await BookSetItem.create({
        book_set_id: bookSet._id,
        book_id: item.book_id,
        quantity: item.quantity
      });
    }

    res.status(201).json({
      message: "Book Set created successfully",
      data: bookSet
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create book set",
      error: error.message
    });
  }
};

// GET BOOK SETS (WITH FILTERS)
exports.getBookSets = async (req, res) => {
  try {
    const filters = req.query;

    const bookSets = await BookSet.find(filters)
      .populate("board_id medium_id class_id year_id");

    res.status(200).json({
      message: "Book sets fetched successfully",
      data: bookSets
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch book sets",
      error: error.message
    });
  }
};

// GET SINGLE BOOK SET WITH BOOKS
exports.getBookSetDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const bookSet = await BookSet.findById(id)
      .populate("board_id medium_id class_id year_id");

    if (!bookSet) {
      return res.status(404).json({
        message: "Book set not found"
      });
    }

    const books = await BookSetItem.find({ book_set_id: id })
      .populate("book_id");

    res.status(200).json({
      message: "Book set details fetched successfully",
      data: {
        bookSet,
        books
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch book set details",
      error: error.message
    });
  }
};

// UPDATE BOOK SET
exports.updateBookSet = async (req, res) => {
  try {
    const { id } = req.params;
    const { books, ...data } = req.body;

    const updatedBookSet = await BookSet.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });

    if (!updatedBookSet) {
      return res.status(404).json({
        message: "Book set not found"
      });
    }

    await BookSetItem.deleteMany({ book_set_id: id });

    for (let item of books) {
      await BookSetItem.create({
        book_set_id: id,
        book_id: item.book_id,
        quantity: item.quantity
      });
    }

    res.status(200).json({
      message: "Book set updated successfully",
      data: updatedBookSet
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update book set",
      error: error.message
    });
  }
};

// DELETE BOOK SET
exports.deleteBookSet = async (req, res) => {
  try {
    const { id } = req.params;

    const bookSet = await BookSet.findById(id);
    if (!bookSet) {
      return res.status(404).json({
        message: "Book set not found"
      });
    }

    await BookSetItem.deleteMany({ book_set_id: id });
    await BookSet.findByIdAndDelete(id);

    res.status(200).json({
      message: "Book set deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete book set",
      error: error.message
    });
  }
};
