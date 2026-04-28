declare let score: number;
declare let sampleUser: string;
declare function addValues(firstValue: number, secondValue: number): number;
declare function showIdentifier(identifier: number | string): void;
declare let sampleRecord: [number, string];
declare let learner: {
    name: string;
    marks: number;
    address: {
        city: string;
        pinCode?: number;
    };
};
type RecordId = number;
type StudentProfile = {
    name: string;
};
type InternshipProfile = {
    stipend: number;
};
type LearnerProfile = StudentProfile & InternshipProfile;
declare let sampleId: RecordId;
declare let joinedProfile: LearnerProfile;
declare let flexibleValue: unknown;
//# sourceMappingURL=script.d.ts.map