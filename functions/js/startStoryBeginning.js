// startStoryBeginning.js

const { db } = require("../firebase");
const { functions } = require("./config");
const { storyBeginning } = require("./storyBeginning.js");


const startStoryBeginning = functions.runWith({ timeoutSeconds: 350 }).https.onCall(async ({bookData}, context) => {

    console.log("Starting Story Beginning");

    const bookId = bookData.id;
    const userId = context.auth.uid;
    const bookRef = db.collection("users").doc(userId).collection("inProgress").doc(bookId);

    const startTime = Date.now();

    if (!('pages' in bookData)) {
        if ( !('processing' in bookData) || !bookData.processing) {
            //set "processing" to true
            await bookRef.update({
                processing: true,
            });

            //call storyBeginning function
            try {
                let generatedBook = await storyBeginning(userId, bookData, startTime);

                console.log("generatedBook", JSON.stringify(generatedBook))

                generatedBook.processing = false;
                
                await bookRef.update({
                    ...generatedBook,
                });

                return { success: true, bookData: generatedBook};

            } catch (error) {
                console.log('ERROR: ', error);
                await bookRef.update({
                    processing: false,
                    generationFailure: {stage: 'beginning', regenerationAttemptsLeft: '3', showFailureMode: true, failureMadeIn: 'startStoryBeginning'}
                });
                return { success: false, bookData: bookData, error: "Book generation failed"};
            }
            
        } else {
            return { success: false, bookData: bookData, error: "Book is already processing"};
        }
    } else {
        return { success: false, bookData: bookData, error: "Book already has beginning"};
    }
    

})

module.exports = {
    startStoryBeginning,
};