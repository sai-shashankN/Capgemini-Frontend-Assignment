console.log("TypeScript practice");

// Type inference
let score = 10;
score = 20;

// Type annotation
let sampleUser: string = "Sample User";

function addValues(firstValue: number, secondValue: number): number {
    return firstValue + secondValue;
}

console.log(addValues(6, 7));

// Union type
function showIdentifier(identifier: number | string): void {
    console.log(identifier);
}

showIdentifier("sample-id");
showIdentifier(12);

// Tuple
let sampleRecord: [number, string] = [1, "Sample"];
console.log(sampleRecord);

// Object type with optional field
let learner: {
    name: string;
    marks: number;
    address: {
        city: string;
        pinCode?: number;
    };
} = {
    name: "Sample Learner",
    marks: 85,
    address: {
        city: "Sample City"
    }
};

console.log(learner);

// Type aliases and intersection types
type RecordId = number;
type StudentProfile = {
    name: string;
};
type InternshipProfile = {
    stipend: number;
};
type LearnerProfile = StudentProfile & InternshipProfile;

let sampleId: RecordId = 234;
let joinedProfile: LearnerProfile = {
    name: "Sample Name",
    stipend: 99
};

console.log(sampleId, joinedProfile);

// Unknown type narrowing
let flexibleValue: unknown;
flexibleValue = "sample text";

if (typeof flexibleValue === "string") {
    console.log(flexibleValue.toUpperCase());
} else {
    console.log(flexibleValue);
}
