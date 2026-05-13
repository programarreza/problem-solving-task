// 1: Reverse words in a sentence
function reverseWord(str) {
  return str.split(" ").reverse().join(" ");
}
console.log(reverseWord("Hello World"));


// 2: Find all pairs with a given sum in an array
function findPairs(arr, target) {
    const seen = new Set();
    const pairs = [];

    for (let num of arr) {
        let complement = target - num;

        if (seen.has(complement)) {
            pairs.push([complement, num]);
        }
        
        seen.add(num);
    }

    return pairs;
}