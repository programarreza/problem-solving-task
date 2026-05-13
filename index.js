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

// 3: Check if an array is a palindrome
function isArrayPalindrome(arr) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    if (arr[left] !== arr[right]) return false;
    left++;
    right--;
  }
  return true;
}


// 4: Rotate a matrix 90 degrees clockwise
function rotateMatrix(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  for (let i = 0; i < n; i++) {
    matrix[i].reverse();
  }
  return matrix;
}

// 5: Remove duplicates from a string
function removeDuplicates(str) {
  const seen = new Set();
  let result = '';
  for (const ch of str) {
    if (!seen.has(ch)) {
      seen.add(ch);
      result += ch;
    }
  }
  return result;
}
