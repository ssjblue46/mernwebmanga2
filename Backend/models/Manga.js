const mongoose = require("mongoose");

const mangaSchema = new mongoose.Schema({
  name: String,
  file: String,
  uploadedBy: String
});

module.exports = mongoose.model("Manga", mangaSchema);
