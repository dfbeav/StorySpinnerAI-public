// processNewBookEntry.js

const { db } = require("../firebase");
const { functions, openai } = require("./config");
const { storyBeginning } = require("./storyBeginning.js");


const processNewBookEntry = functions.runWith({ timeoutSeconds: 350 }).https.onCall(async ({userPrompt, narratorId, voiceId, rhymeSelected}, context) => {
  // Get the user's ID from the function context
  const userId = context.auth.uid;
  const userRef = db.collection("users").doc(userId);

  let startTime = Date.now();

  try {
    // Get the user's document snapshot
    const userSnapshot = await userRef.get();

    if (userSnapshot.exists && userSnapshot.data().hasOwnProperty("credits")) {
      let currentCredits = userSnapshot.data().credits;

      if (currentCredits > 0) {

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
        const responseText = openaiResponse.data.choices[0].message.content.trim();

        console.log("Suitable? ", responseText);

        if (/^\d+[.,;]?$/.test(responseText) && responseText <= 7) {
            // Reduce the user's credits by 1
          await userRef.update({
            credits: currentCredits - 1,
          });

          // Generate a unique ID for the new book entry
          const bookId = userRef.collection("inProgress").doc().id;


          // Save the "prompt" data and the unique ID in a "inProgress" collection and document based on the bookId
          const newBook = {
            id: bookId,
            initialPrompt: userPrompt,
            narratorId: narratorId,
            voice_id: voiceId,
            rhymeSelected: rhymeSelected,
          };

          // Save the new book entry in the "inProgress" collection
          // If the bookId document doesn't exist, it will be created
          await userRef.collection("inProgress").doc(bookId).set(newBook);


          //Run storyBeginning.js
          //let generatedBook = await storyBeginning(userId, newBook, startTime);

          // Process the new book entry and return a success response
          // Add your logic to process the new book entry here

          return { success: true, newBook };
        } else {
          // Return an error response
          return { success: false, error: "notSuitable", details: responseText };
        }

        
      } else {
        // Insufficient credits, return an error response
        return { success: false, error: "InsufficientCredits" };
      }
    } else {
      // User document not found or no "credits" field, return an error response
      return { success: false, error: "User not found or credits not initialized" };
    }
  } catch (error) {
    console.error("Error processing new book entry:", error);
    return { success: false, error: "Error processing new book entry", details: error };
  }
});

module.exports = {
  processNewBookEntry,
};
