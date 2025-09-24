const mongoose = require("mongoose");
const categorySchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
});

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
