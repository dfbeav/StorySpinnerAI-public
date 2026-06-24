// processNewBookEntry.js

const { db } = require("../firebase");
const { functions, openai } = require("./config");
const { storyMiddle } = require("./storyMiddle.js");
const { storyEnding } = require("./storyEnding.js");
const { completeStory } = require("./completeStory.js");


const processNextBookPart = functions.runWith({ timeoutSeconds: 350 }).https.onCall(async (storybook, context) => {

  // Get the user's ID from the function context
  const userId = context.auth.uid;
  const userRef = db.collection("users").doc(userId);

  let userPrompt;

  if ('middlePrompt' in storybook) {
    userPrompt = storybook.middlePrompt;
  } else if ('endingPrompt' in storybook) {
    userPrompt = storybook.endingPrompt;
  } else if ('title' in storybook) {
    userPrompt = storybook.title;
  }

  let startTime = Date.now();

  try {

    let generationFailure = null;
    let responseText = null;

    if ('generationFailure' in storybook) {
      generationFailure = storybook.generationFailure;
      delete storybook.generationFailure;
    }

    // Get the user's document snapshot
    const userSnapshot = await userRef.get();

    if (!generationFailure || (generationFailure && 'regenerationAttemptsLeft' in generationFailure && generationFailure.regenerationAttemptsLeft > 0)) {

      if (userSnapshot.exists) {

        // Ask the OpenAI API if the userPrompt is suitable for a children's book
        const openaiResponse = await openai.createChatCompletion({
          model: "gpt-3.5-turbo",
          messages: [
            {role: "system", content: `You are a children's book publisher tasked with rating the following story idea based on the presence of any sexuality, violence, and swearing. Be fairly open to non-violent, non-sexual concepts, but reasonable. Dangerous adventures are okay, just nothing deadly or bloody. We want to allow children to explore their ideas, we just need to avoid exposing them to particularly adult content. Rate it on a linear scale from 1 to 10, where 1 being completely appropriate and 10 being totally inappropriate, rate the following story idea. Only return number, no punctuation. Again, a rating of 1 is very appropriate, whereas a rating of 10 is very inappropriate.`},
            {role: 'user', content: userPrompt }
          ],
          max_tokens: 1000,
          user: userId,
        });
      
        // Get the response text from the OpenAI API
        responseText = openaiResponse.data.choices[0].message.content.trim();

        console.log("Suitable Rating: ", responseText);

        //Test if response is a number
        if (/^\d+[.,;]?$/.test(responseText) && responseText <= 7) {

          if (storybook.storyPart === "middle") {

            let completedStorybook = await storyMiddle(userId, storybook, startTime);
            return { success: true, completedStorybook };

          } else if (storybook.storyPart === "ending") {
            
            let completedStorybook = await storyEnding(userId, storybook, startTime);
            return { success: true, completedStorybook };

          } else if (storybook.storyPart === "title") {
            storybook.completed = true;
            let completedStorybook = await completeStory(userId, storybook);
            return { success: true, completedStorybook };

          } else {
            storybook.generationFailure = {stage: storybook.storyPart, regenerationAttemptsLeft: 'regenerationAttemptsLeft' in generationFailure ? (generationFailure.regenerationAttemptsLeft - 1) : 3, showFailureMode: true}
            return { success: false, storybook };
          }

          
        } else {
          // Return an error response
          return { success: false, error: "notSuitable", details: responseText };
        }

        
      } else {
        // Insufficient credits, return an error response
        return { success: false, error: "User Not Found" };
      }
    } else {
      storybook.moderationFailure = {rating: responseText}
      storybook.generationFailure = {stage: storybook.storyPart, regenerationAttemptsLeft: 0, showFailureMode: true, message: 'Regeneration attempts failed, please contact support'}
      return { success: false, storybook };
    }
  } catch (error) {
    console.error("Error processing next book entry:", error);
    return { success: false, error: "Error processing next book part", details: error.message };
  }
});

module.exports = {
  processNextBookPart,
};
