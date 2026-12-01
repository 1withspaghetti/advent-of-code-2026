import fs from "fs";

const data = fs
  .readFileSync("input.txt", { encoding: "utf-8" })
  .trim()
  .split("\n")
  .map((str) => parseInt(str));

// Map a number to how many times it appears
const map = new Map();

// Increment every element of the map
for (let num of data) {
  let curr = map.get(num) ?? 0;
  map.set(num, curr + 1);
}

const top = [...map.entries()] // Get all entries as array
  .sort(([ka, va], [kb, vb]) => va - vb) // Sort based on count (value) FOR PART 2: this was changed to reverse the sort
  .slice(0, 3); // Get the top 3

console.log(top);

const answer = top
  .map((kv) => kv[0]) // Map to only the id (key)
  .reduce((a, b) => a * b, 1); // Multiply together

console.log(answer);
