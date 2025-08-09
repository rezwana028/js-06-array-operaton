/*write a javascript code to get the even numbers from the array using any looping technique
const number = [12, 98, 5, 41, 32, 44, 50]
*/

const number = [12, 98, 5, 41, 32, 44, 50];
const evenNumber = [];
for (let i = 0; i < number.length; i++) {
    let num = number[i];
    if (number[i] % 2 === 0) {
        evenNumber.push(num)

    }


}
console.log(evenNumber);


