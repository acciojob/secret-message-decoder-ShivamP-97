//your JS code here. If required.
const encryptedMessage = {
    data: "U2VjcmV0IEFnZW50IE1lc3NhZ2U6IE1pc3Npb24gQWJvcnQgY29tcGxldGUh",
    encryption: "base64"
};

const agentInfo = {
    codename: "ShadowFox",
    clearanceLevel: 7,
    retrievedObject: encryptedMessage
};

const missionPackage = {
    timestamp: Date.now(),
    agent: agentInfo,     
    status: "intercepted"
};

function decodeMessage(pkg) {
    console.log("Accessing encrypted message through heap references...");

    const encrypted = pkg.agent.retrievedObject.data;
    console.log("Encrypted data found:", encrypted);

    const decoded = Buffer.from(encrypted, "base64").toString("utf-8");

    return decoded;
}

const secret = decodeMessage(missionPackage);
console.log("\n--- DECODED SECRET MESSAGE ---");
console.log(secret);
