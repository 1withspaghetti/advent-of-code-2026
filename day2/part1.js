import fs from "fs";

// const data = "roygbv".split("");
const data = fs
    .readFileSync("input.txt", { encoding: "utf-8" })
    .trim()
    .split("");

const WAYPOINTS = "roygbv";

function distanceBetween(colorA, colorB) {
    return ((WAYPOINTS.indexOf(colorB) - WAYPOINTS.indexOf(colorA) + WAYPOINTS.length - 1) % WAYPOINTS.length) + 1
}

let sum = WAYPOINTS.indexOf(data[0]) || WAYPOINTS.length; // Initial travel from red
for (let i = 0; i < data.length - 1; i++) {
    sum += distanceBetween(data[i], data[i + 1])
    // console.log(`Distance from ${data[i]} to ${data[i + 1]} is`, distanceBetween(data[i + 1], data[i]))
}
console.log(sum)