/* models/todo.js */
const mongoose = require("mongoose");

// Declare Schema
const PagesSchema = new mongoose.Schema(
  {
    pagesName: { type: String },
    title: { type: String },
    downloadName: { type: String },
    zipName: { type: String },
    viewList: { type: [String] },
    domData: { type: String },
    AtagCurrent: { type: Number },
    PerPercent: mongoose.Schema.Types.Mixed,
    AtagList: [mongoose.Schema.Types.Mixed],
    AtagOffset: mongoose.Schema.Types.Mixed,
    shareContent: mongoose.Schema.Types.Mixed,
    isAppShare: { type: Boolean },
    appShareCode: { type: String }
  },
  { timestamps: true, versionKey: false }
);

// Declare Model to mongoose with Schema
const Pages = mongoose.model("Pages", PagesSchema);

// Export Model to be used in Node
module.exports = mongoose.model("Pages");
