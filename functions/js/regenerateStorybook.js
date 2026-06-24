// processNewBookEntry.js

const { db } = require("../firebase");
const { functions } = require("./config");
const { storyBeginning } = require("./storyBeginning.js");
const { storyMiddle } = require("./storyMiddle.js");
const { storyEnding } = require("./storyEnding.js");
const { completeStory } = require("./completeStory.js");



//Update the user's data in Firestore to keep client notified of progress
async function updateUserData(userId, bookId, fieldToUpdate) {
    try {
      await db
        .collection("users")
        .doc(userId)
        .collection("inProgress")
        .doc(bookId)
        .update(fieldToUpdate);
    } catch (error) {
      console.error("Error updating user data:", error);
    }
  }


const regenerateStorybook = functions.https.onCall(async ({storybookPart, userId, storybookData}) => {

  const bookId = storybookData.id;

  try {

    storybookData.generationFailure.showFailureMode = false;

    await updateUserData(userId, bookId, { generationFailure: {showFailureMode: false}, loadingPercentage: 0 });

    if (storybookPart === "beginning") {
      storyBeginning(userId, storybookData)

    } else if ( storybookPart ===  "middle") {
      storyMiddle(userId, storybookData)

    } else if ( storybookPart ===  "ending") {
      storyEnding(userId, storybookData)

    } else if ( storybookPart ===  "title") {
      completeStory(userId, storybookData)
    }

    return { success: true, storybookData };
    
  } catch (error) {

    console.error("Error regenerating book part: ", error);

    await updateUserData(userId, bookId, { generationFailure: {showFailureMode: true, loadingPercentage: 0} });

    return { success: false, error: "Error regenerating book part: ", details: error };
  }
});

module.exports = {
    regenerateStorybook,
};
