import fs from "fs";

// const data = "rvvvbg".split("");
const data = fs
    .readFileSync("input.txt", { encoding: "utf-8" })
    .trim()
    .split("");

const WAYPOINTS = "rvbgyo"; // roygbv written in the optimal order for this problem

const sums = new Array(WAYPOINTS.length).fill(0);

for (let i = 0; i < data.length; i++) {
    sums[WAYPOINTS.indexOf(data[i])]++
}

// Although I can just use n * 6 - 5, I want to make this a general solution that works even if the path does not contain every type of waypoint
let sum = 0;
let pending_difference = 0; // The distance since the last waypoint type with values
for (let i = 0; i < WAYPOINTS.length; i++) {
    sum += sums[i] * 6;
    if (sums[i] > 0) {
        sum -= pending_difference; // Only apply once there is a waypoint type with values
        pending_difference = 0;
    }
    pending_difference++;
}

console.log(sums)
console.log(sum)