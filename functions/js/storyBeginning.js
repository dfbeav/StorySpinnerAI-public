// storyBeginning.js
const { openai } = require("./config");
const { db } = require("../firebase");
const { getImage } = require("./getImage.js");
const { getNarration } = require("./getNarration.js");
const { error } = require("firebase-functions/logger");
const { storage, storageBucket } = require("../firebase");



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


const storyBeginning = async (userId, story, startTime) => {

    const numberOfPages = {
        number: 4,
        wordNumber: 'Four',
        totalSentences: 8,
    }

    const bookId = story.id;
    const voiceId = story.voice_id;

    const failureMode = { generationFailure: {stage: 'beginning', regenerationAttemptsLeft: '3', showFailureMode: true, failureMadeIn: 'storyBeginning'}};

    try {

        console.log('Beginning story generation')

        const rhymingPrompt = story.rhymeSelected ? ["rhyming", "Make each sentence on a page rhyme with the other.", ". Make each sentence ryhme with the other for each page."] : ["", "", ""];

        //Update User on progress
        updateUserData(userId, bookId, { currentlyFetchingData: true, loadingPercentage: 10 });

        // PART 1
        // Ask the OpenAI API for the first 6 sentences of a children's story
        let storyResponseJSON = {};
        const storyRetries = 5;
        
        for (let attempt = 0; attempt < storyRetries; attempt++) {
            try {
                const openaiResponse = await openai.createChatCompletion({
                    model: "gpt-3.5-turbo",
                    messages: [
                        {role: "system",
                            content: `You are a children's book author tasked with writing the first ${numberOfPages.number} pages (${numberOfPages.totalSentences} sentences total) of a new childrens ${rhymingPrompt[0]} storybook based on the requested prompt. Always end each entry with a full stop. Do not start with "once upon a time." Each page naturally follows the previous one. Include a named main character if appropriate, and give them specific goals. End on a cliff hanger or conflict introduction, but do not put the main character in mortal danger. Never leave a book sentense ongoing, end each one with a period or ellipsis. Additionally, for each page, provide a detailed description for artwork to go along with the story, but do not include character names, only include a visual description of the character and the scene, listing each aspect in short concise phrases/words; here's an example using the Mona Lisa: "a beautiful young woman from the renaissance sitting in a chair, long thin brown hair, mysterious smile, dark hills and natural environment in the background". Remember, end this part of the story on a cliff hanger or interesting conflict introduction (but do not put the main character in mortal danger); something specific. ${numberOfPages.wordNumber} pages total, two sentences on each page, and a description for each page that uses descriptions of character instead of their names. ${rhymingPrompt[1]} Only respond to this prompt in JSON format like this, but for ${numberOfPages.wordNumber} pages total in the array: {"pages": [{"firstSentence": "...", "secondSentence": "...", "imagePrompt": "..."}, ... ]}.`}, 
                        {role: 'user', 
                            content: story.initialPrompt + ` (Keep the story in line with this prompt, have surpises but maintain the characters' motivations and goals throughout. ${rhymingPrompt[2]} Only respond to this prompt in JSON format like this, but for ${numberOfPages.wordNumber} pages total in the array: {"pages": [{"firstSentence": "...", "secondSentence": "...", "imagePrompt": "..."}, ... ]})`
                    }],
                    max_tokens: 1000,
                    user: userId,
                });
        
                // Get the response text from the OpenAI API
                const storyResponse = openaiResponse.data.choices[0].message.content.trim();

                storyResponseJSON = JSON.parse(storyResponse);

        
                // Check if storyResponseJSON.pages exists and is an array
                if (!Array.isArray(storyResponseJSON.pages)) {
                    throw new Error("Invalid response format: 'pages' is missing or not an array");
                }
        
                // If parsing was successful, break out of the loop
                break;
            } catch (e) {
                // Log the error if needed
                console.error(`Write Story Attempt ${attempt + 1} failed: ${e.message}`);
                
                // If it's the last attempt, rethrow the error
                if (attempt === storyRetries) {
                    throw e;
                }
            }
        }




        let entireStorySoFar = ""

        storyResponseJSON.pages.forEach((page) => {
            entireStorySoFar += page.firstSentence + ' ' + page.secondSentence + ' ';
        })
                
        // PART 2
        // Analyze the main character of the story
        //
        const characterRetries = 5;
        
        for (let attempt = 0; attempt < characterRetries; attempt++) {
            try {
                const characterAnalysis = await openai.createChatCompletion({
                    model: "gpt-3.5-turbo",
                    messages: [
                        {role: "system",
                            content: `You are a children's book author API. Identify the characters of this story and create an accurate physical description for them. Single sentence. Make it strictly based on physical description. No additional character element references or actions. No location details. One sentence per character description only. Feel free to creatively expand on the description if it is only a few words. Since you are an API, you respond only in the following format: {"characters": [{name: "...", "description": "..."}]}. For example, "Midnight the female black cat goes on an adventure to another world. She loves to run and to eat." would return {"characters": [{name: "Midnight", "description": "A female black cat with bright yellow eyes."}]}, and "David was a young boy. Rachel was a young blonde girl. They wanted to sail around the world." would return {"characters": {name: "David", "description": "A young boy with black hair and green eyes wearing a sailors uniform."}, "secondaryCharacter": [{name: "Rachel", "description": "A young girl with blonde hair and brown eyes wearing a red sun dress."}]}`
                        },
                        {role: 'user',
                            content: story.initialPrompt + '... ' + entireStorySoFar
                        }
                    ],
                    max_tokens: 100,
                });
            
                // Get the response text from the OpenAI API
                let characterAnalysisResponse = characterAnalysis.data.choices[0].message.content.trim();
                let characterAnalysisResponseJSON = JSON.parse(characterAnalysisResponse);

                storyResponseJSON.characters = characterAnalysisResponseJSON.characters;

                console.log("Character Analysis Response: ", JSON.stringify(characterAnalysisResponseJSON))

                console.log(JSON.stringify(storyResponseJSON.pages[0]))
            
            
                // For each storyResponseJSON.pages[i].imagePrompt, remove character name and replace with description
                storyResponseJSON.pages.forEach((page) => {

                    //For each page, replace each character name with their description
                    storyResponseJSON.characters.forEach((character) => {
                        if (page.imagePrompt.includes(character.name)) {
                            page.imagePrompt = page.imagePrompt.replace(new RegExp(character.name, 'g'), character.description);
                        }
                    })
                    
                });
            

                // If parsing was successful, break out of the loop
                break;
            } catch (error) {
                console.error("An error occurred while processing the main character analysis:", error);
                
                // If it's the last attempt, rethrow the error
                if (attempt === characterRetries) {
                    throw error;
                }
            }
        }


        // Update User on progress
        updateUserData(userId, bookId, { loadingPercentage: 25 });


        // PART 3
        //Send for all 5 Image
        const getAllImages = async () => {

            let images = [];

            for (let index = 0; index < storyResponseJSON.pages.length; index++) {
                console.log("Getting Page Artwork");

                const prompt = `A storybook artwork featuring ((${storyResponseJSON.pages[index].imagePrompt})), artistic, beautiful, professional artwork, art by Mai Kemble, Andy Catling, Katie Risor, Claudia Gadotti, Talitha Shipman, Dana Regan, Basia Tran, Nathalie Kranich`;

                try {
                    const artworkResponse = await getImage(storage, prompt);
                    images.push(artworkResponse);
                } catch (error) {
                    images.push(false);
                    await updateUserData(userId, bookId, failureMode.generationFailure );
                    throw error
                }
            }
        
            return images;
        };
        
        

       
          


        // PART 4
        // Get Narration for each page
        //
            
        // Call the Eleven Labs API to get narration for each page, return each request before sending for the next

        const getAllNarrations = async () => {
            const narrations = [];
        
            for (let index = 0; index < storyResponseJSON.pages.length; index++) {
                console.log("Getting Narration");
                try {
                    const narrationResponse = await getNarration(storage, storageBucket, voiceId, storyResponseJSON.pages[index]);
                    narrations.push(narrationResponse);
                } catch (error) {
                    narrations.push(false);
                    await updateUserData(userId, bookId, failureMode.generationFailure );
                    throw error
                }
            }
        
            return narrations;
        };


        let imagePromises = getAllImages();
        let narrationPromises = getAllNarrations();


        // PART 5
        // Get suggestions for how the story should continue
        //

        //combine the first and second sentences into one string for each object in the array, and combine them all into one string
        const middleSuggestionsPromise = async () => {
            return new Promise((resolve, reject) => {
                setTimeout(async () => {
                    try {
                        console.log('getting Middle Suggestions')
                        const middleSuggestions = await openai.createChatCompletion({
                            model: "gpt-3.5-turbo",
                            messages: [{role: "system", content: `You are a children's book author API. Give me three short suggestions for how the submitted story should continue. One sentence each. Refer to the protagonist by their name. Since you are an API, you respond only in the following format: {"suggestions": ["...", "...", "..."]}`}, {role: 'user', content: entireStorySoFar }],
                            max_tokens: 1000,
                        });
        
                        // Get the response text from the OpenAI API
                        const middleSuggestionsResponse = middleSuggestions.data.choices[0].message.content.trim();
        
                        //Update User on progress
                        await updateUserData(userId, bookId, { loadingPercentage: 75 });
        
                        resolve(JSON.parse(middleSuggestionsResponse));
                    } catch (err) {
                        await updateUserData(userId, bookId, failureMode.generationFailure);
                        reject(err);
                    }
                }, 2500);
            });
        };




    // PART 6
        // Get suggestions for how the story should continue
        //

        //combine the first and second sentences into one string for each object in the array, and combine them all into one string
        const motivationIdentificationPromise = async () => {
            return new Promise((resolve, reject) => {
                setTimeout(async () => {
                    try {
                        console.log('getting Motivation Identification')
                        const middleSuggestions = await openai.createChatCompletion({
                            model: "gpt-3.5-turbo",
                            messages: [{role: "system", content: `You are a childrens storybook API. Read the following story and identify the main motivation of the main character. If it's not explicitely stated, return only the word 'false'... Otherwise, return a sentence describing the character's motivation.`}, {role: 'user', content: entireStorySoFar }],
                        });
        
                        //Update User on progress
                        await updateUserData(userId, bookId, { loadingPercentage: 75 });
        
                        // Get the response text from the OpenAI API
                        resolve(middleSuggestions.data.choices[0].message.content.trim());
                    } catch (err) {
                        await updateUserData(userId, bookId, failureMode.generationFailure);
                        reject(err);
                    }
                }, 5000);
            });
        };




            // ✔ ✔ ✔  Wait for all images and middle suggestions to be returned ✔ ✔ ✔
            const [images, narration] = await Promise.all([
                imagePromises,
                narrationPromises, 
            ]);
            
            const [middleSuggestions, motivation] = await Promise.all([
                middleSuggestionsPromise(),
                motivationIdentificationPromise(),
            ]);


            // Assign images to each page
            for (let index = 0; index < storyResponseJSON.pages.length; index++) {
                storyResponseJSON.pages[index].image = images[index];
            }

            // Assign narration to each page
            for (let index = 0; index < storyResponseJSON.pages.length; index++) {
                storyResponseJSON.pages[index].narration = narration[index];
            }

            // Add the middleSuggestions to the story object
            storyResponseJSON.middleSuggestions = middleSuggestions.suggestions;

            // Add the motivation to the story object
            storyResponseJSON.mainCharacterMotivation = motivation;

            //Designate next step
            storyResponseJSON.storyPart = 'middle';

            //Add duration of story generation to story object
            let duration = Date.now() - startTime;
            storyResponseJSON.beginningGenerationTime = duration / 1000 + ' seconds';

            //Update Users data in Firestore
            await updateUserData(userId, bookId, { ...storyResponseJSON, currentlyFetchingData: false, loadingPercentage: 100 });

            // DONE!
            // Return the story object
            return { ...storyResponseJSON, currentlyFetchingData: false, loadingPercentage: 100 };

    } catch (err) {

        error("An error occurred while generating the Story Beginning", err);

        // Update the user data in Firestore to indicate the book generation was not completed
        await updateUserData(userId, bookId, {...story, generationFailure: failureMode.generationFailure, currentlyFetchingData: false} );
        throw err;
    }


};

module.exports = {
    storyBeginning,
};