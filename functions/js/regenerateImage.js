const { storage } = require("../firebase.js");
const { db } = require("../firebase.js");
const { functions, openai } = require("./config.js");
const { getImage } = require("./getImage.js");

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

  const getNewPrompt = async (storybookData, page, pageIndex) => {
     //Get different image description
     const openaiResponse = await openai.createChatCompletion({
        model: "gpt-3.5-turbo",
        messages: [{role: "system", content: `You are a children's book illustrator tasked with pitching the artwork for a page in a new childrens storybook based on the sentences provided. FProvide a creative prompt for artwork to go along with the story, only include a visual description of the scene, listing each aspect in short concise phrases/words; here's an example using the Mona Lisa: "a beautiful young woman from the renaissance sitting in a chair, long thin brown hair, mysterious smile, dark hills and natural environment in the background." Do not use any words that have to do with kids or children. References to children and sex are banned.`}, {role: 'user', content: page.firstSentence + page.secondSentence }],
        max_tokens: 1500,
        user: userId,
    });
    
    //Success
    const newImagePrompt = openaiResponse.data.choices[0].text.trim();
    console.log("New Image Prompt: ", responseText);

    let imageURL = await getImage(storage, newImagePrompt);
    
    return imageURL;
}

const regenerateImage = functions.runWith({ timeoutSeconds: 350 }).https.onCall(async ({storybookData, page, pageIndex}, context) => {

    const userId = context.auth.uid;
    const bookId = storybookData.id;

    if (page.image && !page.image.regenerateImage) {
        
        const attempts = page.image && ("attempts" in page.image) ? page.image.attempts : 0;

        let pages = storybookData.pages;


        if (attempts < 3) {

            pages[pageIndex].image = {
                regenerating: true,
                attempts: attempts + 1,
            },

            //Update user data in page[pageIndex].image
            await updateUserData (userId, bookId, { pages: pages });

            // call getImage function
            let imageURL = await getImage(storage, page.imagePrompt);

            if (imageURL) {
                
                pages[pageIndex].image = imageURL;

                await updateUserData(userId, bookId, { pages: pages });

                return { success: true, url: imageURL };
            } else {

                //Try to get new prompt
                let newPrompt;
                try {
                    newPrompt = await getNewPrompt(storybookData, page, pageIndex);
                } catch (error) {
                    console.error("Error getting new prompt:", error);
                }
               
               if (newPrompt) {

                    let imageURL = await getImage(storage, page.imagePrompt);

                    if (imageURL) {
                
                        pages[pageIndex].image = imageURL;

                        await updateUserData(userId, bookId, { pages: pages });

                        return { success: true, url: imageURL };
                    } else {
                        pages[pageIndex].image = {
                                regenerating: false,
                                attempts: attempts + 1,
                            }
        
                        if (attempts + 1 >= 3) {
                            pages[pageIndex].image.maxAttemptsReached = true;
                        }
        
                        await updateUserData(userId, bookId, { pages: pages });
        
        
                        return { success: false, url: null, error: "Failed to generate image: " +  JSON.stringify(imageURL)};
                    }

               } else {
                    pages[pageIndex].image = {
                            regenerating: false,
                            attempts: attempts + 1,
                        }

                    if (attempts + 1 >= 3) {
                        pages[pageIndex].image.maxAttemptsReached = true;
                    }

                    await updateUserData(userId, bookId, { pages: pages });


                    return { success: false, url: null, error: "Failed to generate image: " +  JSON.stringify(imageURL)};
                }
            }
        } else {

            pages[pageIndex].image = {
                regenerating: false,
                attempts: attempts,
                maxAttemptsReached: true,
            }

            await updateUserData(userId, bookId, { pages: pages });

            return { success: false, url: null, error: "Failed to generate image after 3 attempts" };
        }
    } else {

        return { success: false, url: null, error: "Currently regenerating image" };
    }

});

module.exports = {
    regenerateImage,
};