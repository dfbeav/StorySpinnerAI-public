const axios = require('axios');
const { stabilityCredentials } = require("./config");


const getImage = async (storage, imagePrompt) => {


    const saveBase64Image = async (imageBase64) => {
        console.log('Saving base64 image');

        let startTime = new Date();
    
        try {
            // Convert Base64 image to a buffer
            const imageBuffer = Buffer.from(imageBase64, 'base64');
    
            // Path in the Firebase storage
            const firebaseDestPath = 'images/generated_artwork_' + new Date().getTime() + '.png'; 
            const bucket = storage.bucket();
    
            const file = bucket.file(firebaseDestPath);
    
            // Create a write stream to Firebase Storage
            const writeStream = file.createWriteStream({
                metadata: {
                    contentType: 'image/png',
                    public: true, 
                    cacheControl: 'public, max-age=31536000',
                },
            });

            let writeStreamTime = new Date();
            let timeToWriteStream = writeStreamTime - startTime;
            console.log(timeToWriteStream)

    
            // Write the image buffer to Firebase Storage
            writeStream.write(imageBuffer);
            writeStream.end();
    
            return new Promise((resolve, reject) => {
                writeStream.on('finish', () => {
                    const config = {
                        action: 'read',
                        expires: '03-01-2500', 
                    };
                    file.getSignedUrl(config)
                        .then(signedUrls => {

                            let uploadTime = new Date();
                            let timeToUpload = uploadTime - startTime;
                            console.log(timeToUpload)

                            resolve(signedUrls[0]); // getSignedUrl returns an array, we only need the url string, hence [0]
                        })
                        .catch(err => {
                            console.log('Error obtaining signed url');
                            console.log(err);
                            reject(false);
                        });
                });
    
                writeStream.on('error', err => {
                    console.log('Error uploading base64 image');
                    console.log(err);
                    reject(false);
                });
            });
    
        } catch (err) {
            console.log('Error uploading base64 image');
            console.log(err);
            return false;
        }
    };



    let retryCount = 0;

    while(retryCount < 2) {
      try {
        console.log('Getting image from the Stability API');
    
        

        const engineId = 'stable-diffusion-xl-1024-v1-0'
        const apiHost = 'https://api.stability.ai'
        const apiKey = stabilityCredentials.api_key;

        if (!apiKey) throw new Error('Missing Stability API key.')

        const response = await axios({
            method: 'post',
            url: `${apiHost}/v1/generation/${engineId}/text-to-image`,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${apiKey}`,
            },
            data: {
                text_prompts: [
                    {
                        text: imagePrompt,
                    }
                ],
                cfg_scale: 7,
                height: 1024,
                width: 1024,
                steps: 20,
                samples: 1,
            }
        });

        if (response.status !== 200) {
            let rspns = response.status ? response.status : response;
            console.log(rspns);
            throw new Error('Stability API Error: ' + rspns);
        } else {
            console.log('Successful Stability API response');
        }

    
        console.log('Response from the Stability API: ' + JSON.stringify(response.data));
    
        // Save the image to Firebase Storage
        let saveURL = await saveBase64Image(response.data.artifacts[0].base64);
    
        return saveURL;
    
      } catch (error) {
        if (error.response) {
            console.log('Error making request to Stability API: ' + error.response.status);
            console.log(error.response.data);
            console.log(JSON.stringify(error));
        } else {
            console.log(error.message);
            console.log(JSON.stringify(error));
        }
        retryCount++;
        if(retryCount < 2){ 
            console.log('Retrying...');
        }
      }
    }
    
    console.log("Failed after several attempts");
    return false;
};

module.exports = {
  getImage,
};