// validateAccessCode.js
const { functions } = require("./config");
const { db } = require("../firebase");

const validateAccessCode = functions.https.onCall(async (data, context) => {
    const accessCode = data.accessCode;
    const appDataRef = db.collection("appData").doc("accessCodes");
  
    // Get the user's ID from the function context
    const userId = context.auth.uid;
    const userRef = db.collection("users").doc(userId);
  
    try {
      const appDataSnapshot = await appDataRef.get();
      const accessCodes = appDataSnapshot.data();
  
      if (accessCodes.hasOwnProperty(accessCode) && !accessCodes[accessCode].redeemed) {
        // Update the "redeemed" parameter to true
        await appDataRef.update({
          [`${accessCode}.redeemed`]: true,
        });
  
        // Get the user's document snapshot
        const userSnapshot = await userRef.get();
        let currentCredits = 0;
  
        // Check if the user document exists
        if (userSnapshot.exists) {
          // If the "credits" parameter exists, update the currentCredits variable
          if (userSnapshot.data().hasOwnProperty("credits")) {
            currentCredits = userSnapshot.data().credits;
          }
  
          // Update the user's "credits" parameter
          await userRef.update({
            credits: currentCredits + accessCodes[accessCode].credits,
          });
        } else {
          // If the user document doesn't exist, create it with the "credits" parameter
          await userRef.set({
            credits: accessCodes[accessCode].credits,
          });
        }
  
        // Return the accessCode field and the valid flag
        return { valid: true, accessCode: accessCodes[accessCode] };
      } else {
        return { valid: false };
      }
    } catch (error) {
      console.error("Error validating access code:", error);
      return { valid: false };
    }
});

module.exports = {
  validateAccessCode,
};
