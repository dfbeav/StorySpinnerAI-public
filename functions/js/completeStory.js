// storyTitle.js
const { db } = require("../firebase");

const completeStory = async (userId, story) => {

  console.log("Saving Story to Completed");

          //copy the completed story to the users "completed" subcollection
          await db
            .collection("users")
            .doc(userId)
            .collection("completed")
            .doc(story.id)
            .set(story);

          //remove the story from the users "inProgress" subcollection
          await db
            .collection("users")
            .doc(userId)
            .collection("inProgress")
            .doc(story.id)
            .delete();

          // Return the story object
          return story;
};


module.exports = {
  completeStory,
};
