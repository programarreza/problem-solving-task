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

// 6: Find the longest increasing subsequence
function lisLength(arr) {
  const dp = new Array(arr.length).fill(1);
  for (let i = 1; i < arr.length; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }
  return Math.max(...dp);
}

// 7: Count the number of vowels in a string
function countVowels(str) {
  const vowels = new Set(['a','e','i','o','u']);
  let count = 0;
  for (const ch of str.toLowerCase()) {
    if (vowels.has(ch)) count++;
  }
  return count;
}


// 8: Find the majority element in an array
function majorityElement(arr) {
  let candidate = arr[0], count = 1;
  for (let i = 1; i < arr.length; i++) {
    if (count === 0) { candidate = arr[i]; count = 1; }
    else if (arr[i] === candidate) count++;
    else count--;
  }
    const freq = arr.filter(x => x === candidate).length;
  return freq > arr.length / 2 ? candidate : null;
}


// 9: Rotate a string by k positions
function rotateString(str, k) {
  const n = str.length;
  k = k % n; 
  if (k === 0) return str;
  return str.slice(n - k) + str.slice(0, n - k);
}


// 10: Find the missing elements in a consecutive sequence
function findMissingElements(arr) {
  const set = new Set(arr);
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const missing = [];
  for (let i = min; i <= max; i++) {
    if (!set.has(i)) missing.push(i);
  }
  return missing;
}


// 11: Rotate an array by k positions
function rotateArray(arr, k) {
  const n = arr.length;
  k = k % n;
  const reverse = (l, r) => {
    while (l < r) {
      [arr[l], arr[r]] = [arr[r], arr[l]];
      l++; r--;
    }
  };
  reverse(0, n - 1); 
  reverse(0, k - 1); 
  reverse(k, n - 1); 
  return arr;
}


// 12: Find the missing number in an array
function findMissingNumber(arr) {
  const n = arr.length + 1; 
  const expectedSum = n * (n + 1) / 2;
  const actualSum = arr.reduce((a, b) => a + b, 0);
  return expectedSum - actualSum;
}


// 13: Find the intersection of two arrays
function intersection(a, b) {
  const setA = new Set(a);
  const result = new Set();
  for (const x of b) {
    if (setA.has(x)) result.add(x);
  }
  return [...result];
}


// 14: Move all zeros to the end of an array
function moveZerosToEnd(arr) {
  let pos = 0;
  for (const num of arr) {
    if (num !== 0) arr[pos++] = num;
  }
  while (pos < arr.length) arr[pos++] = 0;
  return arr;
}


// 15: Implement your own map() function
function myMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}
