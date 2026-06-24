// storyMiddle.js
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



const storyEnding = async (userId, storybook, startTime) => {

    console.log('Story Ending generation')

    const numberOfPages = {
        number: 4,
        wordNumber: 'Four',
        totalSentences: 8,
    }

    const bookId = storybook.id;
    const voiceId = storybook.voice_id;

    const failureMode = { generationFailure: {stage: 'ending', regenerationAttemptsLeft: '3', showFailureMode: true}};

    try {
      //save prompt
      updateUserData(userId, bookId, { endingPrompt: storybook.endingPrompt, currentlyFetchingData: true, loadingPercentage: 10 });

        const rhymingPrompt = storybook.rhymeSelected ? ["rhyming", "Make it rhyme in a fun way.", "Make each sentence ryhme, kind of like a Dr Seuss book."] : ["", "", ""];

        //Get each page of the story and combine text into one string, and combine all pages into one string
        const existingStory = storybook.pages.map((page) => 
            page.firstSentence + " " + page.secondSentence
        ).join(" ");

        // PART 1
        // Ask the OpenAI API for the first 6 sentences of a children's story
        let storyResponseJSON = {};
        const storyRetries = 5;
        
        for (let attempt = 0; attempt < storyRetries; attempt++) {
            try {
                const openaiResponse = await openai.createChatCompletion({
                    model: "gpt-3.5-turbo",
                    messages: [
                        {
                            role: "system", 
                            content: `You are a creative children's book author tasked with writing the final ${numberOfPages.wordNumber} pages (two sentences for each) of a childrens ${rhymingPrompt[0]} storybook based on the requested prompt and the first parts of the storybook. Remember to always end each entry with a full stop, but most importantly, make the story fun and surprising, but keep in line with the character's motivation: [${storybook.mainCharacterMotivation}]. This is the climax and resolution, so make it exciting and try to complete the main character's motivation. ${numberOfPages.wordNumber} pages total, two sentences each. ${rhymingPrompt[1]} The story so far is as follows between the brackets: [${existingStory}]. Only respond to this prompt in JSON format like this, but for exactly ${numberOfPages.wordNumber} page objects total in the pages array: {"pages": [{"firstSentence": "...", "secondSentence": "..."}, ... ]}.`}, 
                        {
                            role: 'user', 
                            content: `${storybook.endingPrompt} (${rhymingPrompt[2]} Only respond to this prompt in JSON format like this, but for exactly ${numberOfPages.wordNumber} page objects total in the pages array: {"pages": [{"firstSentence": "...", "secondSentence": "...", ... ]}.)` }],
                    max_tokens: 1500,
                    user: userId,
                });

                // Get the response text from the OpenAI API
                const storyResponse = openaiResponse.data.choices[0].message.content.trim();

                console.log(JSON.stringify(storyResponse))

                storyResponseJSON = JSON.parse(storyResponse);

                // Check if the number of pages in the response matches the requested number of pages
                if (storyResponseJSON.pages.length === numberOfPages.number) {
                    // If parsing was successful, break out of the loop
                    break;
                } else {
                    if (attempt === storyRetries - 1) {
                        throw new Error(`Expected ${numberOfPages.number} pages but received ${storyResponseJSON.pages.length} pages.`);
                    }
                }
            } catch (e) {
                // Log the error if needed
                console.error(`Attempt ${attempt + 1} failed: ${e.message}`);
                
                // If it's the last attempt, rethrow the error
                if (attempt === storyRetries - 1) {
                    throw e;
                }
            }
        }



        //Step 2
        //Send for the next Image Descriptions

        const simplifiedPagesArray = storyResponseJSON.pages.map((page) => {
            return page.firstSentence + '' + page.secondSentence
        })

        const allNewPagesCombinedString = JSON.stringify(simplifiedPagesArray)

        const artworkRetries = 5;
        
        for (let attempt = 0; attempt < artworkRetries; attempt++) {
            try {
                const openaiResponse = await openai.createChatCompletion({
                    model: "gpt-3.5-turbo",
                    messages: [{role: "system", content: `You are a children's book illustrator tasked with pitching the artwork of the next ${numberOfPages.wordNumber} pages of a new childrens storybook based on the sentences provided from each page. For each page, provide a creative prompt for artwork to go along with the story, only include a visual description of the scene, listing each aspect in short concise phrases/words; here's an example using the Mona Lisa: "a beautiful young woman from the renaissance sitting in a chair, long thin brown hair, mysterious smile, dark hills and natural environment in the background". ${numberOfPages.wordNumber} creative artwork descriptions total, a visual description for each. Only respond to this prompt in JSON format like this: {"descriptions": ["first description", "second description", "third description"]}.`}, {role: 'user', content: `{"pages": ${allNewPagesCombinedString}}` }],
                    max_tokens: 1500,
                    user: userId,
                });

                // Get the response text from the OpenAI API
                const storyResponse = openaiResponse.data.choices[0].message.content.trim();

                console.log(JSON.stringify(storyResponse))

                const imageDescriptionsJSON = JSON.parse(storyResponse);

                //for each page, replace instances of character name in imagePrompt with the corresponding character description
                imageDescriptionsJSON.descriptions.forEach((page, index) => {
                        
                        //For each page description, replace each character name with their description
                        storybook.characters.forEach((character) => {
                            if (page.includes(character.name)) {
                                page = page.replace(new RegExp(character.name, 'g'), character.description);
                            }
                        })
                });
                
                //Add imagePrompt to each page object
                storyResponseJSON.pages.forEach((page, index) => {
                    page.imagePrompt = imageDescriptionsJSON.descriptions[index];
                })

                // If parsing was successful, break out of the loop
                break;
            } catch (e) {
                // Log the error if needed
                console.error(`Attempt ${attempt + 1} failed: ${e.message}`);
                
                // If it's the last attempt, rethrow the error
                if (attempt === artworkRetries - 1) {
                    throw e;
                }
            }
        }



        // PART 3
        //Check for new characters to track
        let allNewPagesCombined = [];

        storyResponseJSON.pages.map((page) => {
            allNewPagesCombined.push(page.firstSentence + " " + page.secondSentence);
        })

        const characterRetries = 5;
        
        for (let attempt = 0; attempt < characterRetries; attempt++) {
            try {
                const characterAnalysis = await openai.createChatCompletion({
                    model: "gpt-3.5-turbo",
                    messages: [
                        {role: "system",
                            content: `You are a children's book author API. Here is the current list of characters: ${JSON.stringify(storybook.characters)}. The user will submit the next part of the story, please add any new characters to the list of characters if applicable and provide a description of each one of these new characters. Only add to this object, do not remove anything, and always return the whole thing. Only respond to this prompt in JSON format like this: {"characters": [{"name": "...", "description": "..."}, {"name": "...", "description": "..."}, ... ]}.`
                        },
                        {role: 'user',
                            content: allNewPagesCombined.join(" ")
                        }
                    ],
                    max_tokens: 100,
                });
            
                // Get the response text from the OpenAI API
                let characterAnalysisResponse = characterAnalysis.data.choices[0].message.content.trim();
                let characterAnalysisResponseJSON = JSON.parse(characterAnalysisResponse);

                storyResponseJSON.characters = characterAnalysisResponseJSON.characters;

                console.log("Character Analysis Response: ", JSON.stringify(characterAnalysisResponseJSON))
            
            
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




        //Update User on progress
        await updateUserData(userId, bookId, { loadingPercentage: 25 });


    // PART 3
    //Send for the next 5 Image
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
                    await updateUserData(userId, bookId, {...failureMode} );
                    throw error
                }
            }
        
            return narrations;
        };



    // PART 5
    // Get suggestions for how the story should end
    //

        let entireStorySoFar = ""

        storyResponseJSON.pages.forEach((page) => {
            entireStorySoFar += page.firstSentence + ' ' + page.secondSentence + ' ';
        })

        const titleSuggestionsPromise = async () => {
            return new Promise((resolve, reject) => {
                setTimeout(async () => {
                    let retries = 5; // Number of retries
                    while (retries > 0) {
                        try {
                            const titleSuggestions = await openai.createChatCompletion({
                                model: "gpt-3.5-turbo",
                                messages: [{role: "system",
                                                content: `You are a children's book author API. Give me three suggestions for how the submitted story should be titled. Be creative and fun! Since you are an API, you respond only in the following format: {"suggestions": ["...", "...", "..."]}`},
                                            {role: 'user', 
                                                content: entireStorySoFar }],
                                max_tokens: 1000,
                            });
        
                            // Get the response text from the OpenAI API
                            const titleSuggestionsResponse = titleSuggestions.data.choices[0].message.content.trim();
        
                            // Try to parse the JSON response
                            const parsedResponse = JSON.parse(titleSuggestionsResponse);
        
                            // Update User on progress
                            await updateUserData(userId, bookId, { loadingPercentage: 75 });
        
                            resolve(parsedResponse);
                            return; // Exit the loop if successful
                        } catch (err) {
                            if (err instanceof SyntaxError) {
                                // If it's a JSON parsing error, decrement the retry counter
                                retries--;
                                if (retries === 0) {
                                    await updateUserData(userId, bookId, {...failureMode});
                                    reject(new Error("Failed to parse JSON after 5 retries"));
                                }
                            } else {
                                // If it's another type of error, reject the promise
                                await updateUserData(userId, bookId, {...failureMode});
                                reject(err);
                                return;
                            }
                        }
                    }
                }, 2500);
            });
        };


        // Wait for all images and ending suggestions to be returned
        const [images, narration] = await Promise.all([
            getAllImages(),
            getAllNarrations(), 
        ]);


        let titleSuggestions = await titleSuggestionsPromise();


        // Assign images to each page
        for (let index = 0; index < storyResponseJSON.pages.length; index++) {
            storyResponseJSON.pages[index].image = images[index];
        }

        // Assign narration to each page
        for (let index = 0; index < storyResponseJSON.pages.length; index++) {
            storyResponseJSON.pages[index].narration = narration[index];
        }

        // Add the middleSuggestions to the story object
        storybook.titleSuggestions = titleSuggestions.suggestions;

        //add new pages to existing pages array
        storybook.pages = storybook.pages.concat(storyResponseJSON.pages);

        //Designate next step
        storybook.storyPart = 'title';

        //Set duration of generation, converted to seconds
        let duration = Date.now() - startTime;
        storybook.endingGenerationTime = duration / 1000 + ' seconds';

        //Update Users data in Firestore
        await updateUserData(userId, bookId, { ...storybook, currentlyFetchingData: false, loadingPercentage: 100 });


        // DONE!
        console.log('Story Ending complete!')
        // Return the story object
        return { ...storybook, currentlyFetchingData: false, loadingPercentage: 100 };

    } catch (err) {
        error("An error occurred while generating the Story Ending", err);

        // Update the user data in Firestore to indicate the book generation was not completed
        await updateUserData(userId, bookId, { ...storybook, currentlyFetchingData: false, ...failureMode });
        throw err;
    }

};


module.exports = {
    storyEnding,
};
