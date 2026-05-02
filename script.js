
// 📚 STEP 1 — CREATE COMPETITORS


const competitors = [
  {
    name: "Samira Hakimi",
    books: ["Atomic Habits", "Deep Work", "Mindset"],
    totalPages: [320, 280, 250],
    pagesRead: [320, 280, 250]
  },
  {
    name: "Omrah Akram",
    books: ["Rich Dad Poor Dad", "The Alchemist", "Ikigai"],
    totalPages: [200, 180, 220],
    pagesRead: [50, 80, 50]
  },
  {
    name: "Sara Habibi",
    books: ["Start With Why", "Zero to One", "Think Big"],
    totalPages: [240, 210, 190],
    pagesRead: [150, 160, 140]
  },
  {
    name: "Zainab Ahmadi",
    books: ["Psychology of Money", "The Power of Habit", "Focus"],
    totalPages: [260, 300, 220],
    pagesRead: [100, 80, 180]
  }
];

console.log("📖 Welcome to the Reading Championship!\n");

competitors.forEach(c => {
  console.log(`👤 Competitor: ${c.name}`);
});



// 🧮 STEP 2 — REQUIRED FUNCTIONS


function calculateProgress(read, total) {
  return (read / total) * 100;
}


function calculateTotalPagesRead(pagesArray) {
  let sum = 0;
  for (let page of pagesArray) {
    sum += page;
  }
  return sum;
}


function calculateCompletionRate(readArr, totalArr) {
  let totalPercent = 0;

  for (let i = 0; i < readArr.length; i++) {
    totalPercent += calculateProgress(readArr[i], totalArr[i]);
  }

  return totalPercent / readArr.length;
}

// scoring system
function awardPoints(totalPages, completionRate) {
  return Math.round(totalPages + completionRate * 2);
}


// 🔁 STEP 3 — PROCESS EACH COMPETITOR


let leaderboard = [];

console.log("\n📊 Competition Results:\n");

for (let competitor of competitors) {

  let totalPages = calculateTotalPagesRead(competitor.pagesRead);
  let completionRate = calculateCompletionRate(
    competitor.pagesRead,
    competitor.totalPages
  );

  let score = awardPoints(totalPages, completionRate);

  // 🎖️ Title Logic
  let title = "";
  if (totalPages >= 400) {
    title = "🌟 Reading Star";
  } else if (totalPages >= 250) {
    title = "📘 Dedicated Reader";
  } else {
    title = "📗 Rising Reader";
  }

  console.log(
    `${competitor.name}: ${totalPages} pages read, ` +
    `${completionRate.toFixed(1)}% avg completion, ` +
    `Score: ${score} → ${title}`
  );

  leaderboard.push({
    name: competitor.name,
    score: score
  });
}


// 🏆 STEP 4 — FIND THE CHAMPION


let winner = leaderboard[0];

for (let player of leaderboard) {
  if (player.score > winner.score) {
    winner = player;
  }
}

console.log("\n🏆 Champion of the Reading Championship:");
console.log(`🎉 ${winner.name} with ${winner.score} points!`);