// copy the given array into another array so that changing array does not affect on the real array. chane the first element of the copied array to 99

const input = [1, 2, 3];
const copy = [];
// for (const i of input) {
//     copy.push(i)
// }
// copy.shift();
// copy.unshift(99)



// const new_copy = Array.from(input)
// new_copy[0] = 99;


const new_copy2 = copy.concat(input);
new_copy2[0] = 99;


console.log(input);

console.log(new_copy2);

