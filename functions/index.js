// index.js

const { validateAccessCode } = require("./js/validateAccessCode");

const { startStoryBeginning } = require("./js/startStoryBeginning");
const { processNewBookEntry } = require("./js/processNewBookEntry");
const { processNextBookPart } = require("./js/processNextBookPart");
const { regenerateStorybook } = require("./js/regenerateStorybook");
const { regenerateImage } = require("./js/regenerateImage");
const { deleteBook } = require("./js/deleteBook");

module.exports = {
  validateAccessCode,
  startStoryBeginning,
  processNewBookEntry,
  processNextBookPart,
  regenerateStorybook,
  regenerateImage,
  deleteBook,
};