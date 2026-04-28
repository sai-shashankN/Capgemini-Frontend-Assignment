import React from "react";
import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  let sampleUser = "Sample User";
  let marks = 18;
  let image = "/images/sample-image.jpeg";

  let skills = ["Java", "Python", "React", "Spring"];

  return (
    <div>
      <h1>Parent Component</h1>
      <ChildComponent
        sampleUser={sampleUser}
        marks={marks}
        image={image}
        skills={skills}
      />
    </div>
  );
};

export default ParentComponent;
