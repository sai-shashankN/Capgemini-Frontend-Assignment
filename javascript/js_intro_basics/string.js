let sampleUser="Sample User"
console.log(sampleUser)

// length
console.log(sampleUser.length)

//uppercase
console.log(sampleUser.toUpperCase())

//lowercase
console.log(sampleUser.toLowerCase())



// replace replaceAll


let sampleLocation="Sample Location";

let replace=sampleLocation.replace('a','z');
console.log(replace)


//replaceAll
let all="ababababababa";
let replceall=all.replaceAll('a','O');
console.log(replceall)



//trim
// let info="Iam Sample User "
// console.log(info.length);
// console.log(info.trim().length);


// //trimStart
// let start="   Sample User";
// console.log(start);
// console.log(start.trimStart())


// //trimEnd
// let end="Sample User   ";
// console.log(end)
// console.log(end.trimEnd())


///substring
// let info="Iam from SAMPLE_CITY"

// console.log(info.substring(1))

// slice---> same as substring but support negative values
// console.log(info.slice(-2,-5))



//split

let info="Iam from SAMPLE_CITY";

console.log(info)
console.log(info.split(" "))
console.log(info.split("_"))
console.log(info.split(""))



//concat

let samplePartOne="Sample"

let samplePartTwo="Sample User"

let samplePartThree="Kumar"

let combinedSample=samplePartOne.concat(samplePartTwo).concat(samplePartThree);
let formattedSample=samplePartOne.concat(" ").concat(samplePartTwo).concat(" ").concat(samplePartThree);


console.log(combinedSample);
console.log(formattedSample);



























