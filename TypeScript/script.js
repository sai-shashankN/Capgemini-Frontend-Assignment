"use strict";
console.log("TypeScript practice");
// Type inference
let score = 10;
score = 20;
// Type annotation
let sampleUser = "Sample User";
function addValues(firstValue, secondValue) {
    return firstValue + secondValue;
}
console.log(addValues(6, 7));
// Union type
function showIdentifier(identifier) {
    console.log(identifier);
}
showIdentifier("sample-id");
showIdentifier(12);
// Tuple
let sampleRecord = [1, "Sample"];
console.log(sampleRecord);
// Object type with optional field
let learner = {
    name: "Sample Learner",
    marks: 85,
    address: {
        city: "Sample City"
    }
};
console.log(learner);
let sampleId = 234;
let joinedProfile = {
    name: "Sample Name",
    stipend: 99
};
console.log(sampleId, joinedProfile);
// Unknown type narrowing
let flexibleValue;
flexibleValue = "sample text";
if (typeof flexibleValue === "string") {
    console.log(flexibleValue.toUpperCase());
}
else {
    console.log(flexibleValue);
}
//# sourceMappingURL=script.js.map