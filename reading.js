// reading.js - Tracks a week of reading, including a rest day, and estimates book completion time.

let sum = 0;
let bigDays = 0;
let readingDays = 0;

console.log("Weekly reading:");

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  // Day 4 is a rest day, so skip it.
  if (day === 4) {
    console.log(`Day ${day}: rest day`);
    continue;
  }

  sum += pages;
  readingDays++;

  if (pages > 13) {
    bigDays++;
  }

  console.log(`Day ${day}: ${pages} pages`);
}

const average = sum / readingDays;

console.log(`Total pages read: ${sum}`);
console.log(`Days with more than 13 pages: ${bigDays}`);
console.log(`Average pages per reading day: ${average.toFixed(2)}`);

// Estimate how many days it takes to finish a 200-page book at 15 pages per day.
let bookPagesRead = 0;
let bookDays = 0;

while (bookPagesRead < 200) {
  bookPagesRead += 15;
  bookDays++;
}

console.log(`Days to finish a 200-page book at 15 pages per day: ${bookDays}`);
console.log(`Pages reached: ${bookPagesRead}`);
