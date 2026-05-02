const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a sentence ending with a period: ", function(sentence) {

  let length = 0;
  let words = 1;
  let vowels = 0;

  for (let ch of sentence) {
    length++;

    if (ch === " ") {
      words++;
    }

    if ("aeiouAEIOU".includes(ch)) {
      vowels++;
    }

    if (ch === ".") {
      break;
    }
  }

  console.log("Length:", length);
  console.log("Words:", words);
  console.log("Vowels:", vowels);

  rl.close();
});