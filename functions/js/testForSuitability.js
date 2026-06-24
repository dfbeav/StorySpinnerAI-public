// testForSuitability.js
const { functions, openai } = require("./config");

const testForSuitability = async ({userId, prompt}) => {
  try {
    const openaiResponse = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [{role: "system", content: `You are a children's book publisher tasked with judging whether or not the following story idea is void of any sexuality, violence, swearing, or similarly inappropriate concepts for a children's book. Be fairly open to non-violent, non-sexual concepts, but reasonable. We want to allow children to explore their ideas, we just need to avoid exposing them to particularly adult content. Only return the word 'true' or 'false', no punctuation.`}, {role: 'user', content: data.prompt}],
      temperature: 0,
      user: userId,
    });

    const response = openaiResponse.data.choices[0].message.content.trim();

    if (response == "true" || response == "true." || response == "True" || response == "True." || response == "True" || response == "TRUE") {

      return true;

    } else {

      return false;

    }

  } catch (error) {
    throw new functions.https.HttpsError('internal', 'Error during OpenAI API call');
  }
};

module.exports = {
  testForSuitability,
};
