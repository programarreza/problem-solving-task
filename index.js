// problem-1-Reverse words in a sentence
function reverseWord(str){
    return str.split(' ').reverse().join(' ')
}
console.log(reverseWord("Hello World"));
