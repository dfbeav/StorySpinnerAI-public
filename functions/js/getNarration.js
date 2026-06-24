const axios = require('axios');
const { error } = require("firebase-functions/logger");
const { elevenLabsCredentials } = require("./config");

const getNarration = async (storage, storageBucket, voiceId, page) => {

    const saveAudioFile = async (audioFile) => {
        let audioSaveRetries = 5;
        while (audioSaveRetries > 0) {

            console.log('saving audio file')
                // Generate a unique filename for the narration
            try {
                const fileName = `narrations/${new Date().toISOString()}.mp3`;

                const bucket = storage.bucket();
                const file = bucket.file(fileName);
                // Upload the narration to Firebase Storage
                await file.save(audioFile.data, { contentType: 'audio/mp3' });

                // Get the public URL from Firebase Storage
                await file.makePublic();

                const fileUrl = `https://storage.googleapis.com/${storageBucket}/${fileName}`;

                return fileUrl;
            } catch (err) {
                audioSaveRetries--;
                if (audioSaveRetries === 0) {
                    // Report the error
                    error("Error saving narration to Firebase Storage", JSON.stringify(err));
                    return false;
                }
            } 
        }
    }

    try {
        //replace all commas and periods with ellipses
        const story = page.firstSentence + ' ' + page.secondSentence;
        const processedPage = story.replace(/[,\.]/g, '...').replace(/\?/g, '? ...').replace(/\!/g, '! ...');

        const url = `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?optimize_streaming_latency=3`;

        const headers = {
            "xi-api-key": elevenLabsCredentials.api_key,
        };

        const requestData = {
            "text": processedPage,
            "model_id": "eleven_monolingual_v1",
            "voice_settings": {
                "stability": 0.2,
                "similarity_boost": 0.5
            }
        };

        let audioResponse = await axios({
            method: 'post',
            url: url,
            data: requestData,
            headers: headers,
            responseType: 'arraybuffer'
        });

        if (audioResponse.data) {
            // Save the narration to Firebase Storage
            return await saveAudioFile(audioResponse);
        } else {
            error("An error occurred while getting the narration", JSON.stringify(audioResponse.data));
            return false;
        }
    } catch (err) {
        // Report the error
        error("An error occurred while getting the narration", JSON.stringify(err));
        return false;
    }
}

module.exports = {
    getNarration
}
