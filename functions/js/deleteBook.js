// processNewBookEntry.js

const { db } = require("../firebase");
const { functions } = require("./config");
const { storage } = require("../firebase");


const deleteBook = functions.https.onCall(async ({ bookId }, context) => {
  const userId = context.auth.uid;
  const bookRef = db.collection("users").doc(userId).collection("inProgress").doc(bookId);

  try {
    const storybook = await bookRef.get();
    const bucket = storage.bucket();

    // Use Promise.all to wait for all deletions to complete
    await Promise.all(storybook.data().pages.map(async (page) => {
      try {
        const imagePath = page.image.split("/").slice(3).join("/");
        const narrationPath = page.narration.split("/").slice(3).join("/");

        const imageFile = bucket.file(imagePath);
        const narrationFile = bucket.file(narrationPath);

        await imageFile.delete();
        await narrationFile.delete();
      } catch (error) {
        console.error("Error deleting file:", error);
        // Handle the error as needed
      }
    }));

    await bookRef.delete();

    return { success: true };
  } catch (error) {
    console.error("Error processing new book entry:", error);
    return { success: false, error: "Error processing new book entry", details: error };
  }
});


module.exports = {
  deleteBook,
};
