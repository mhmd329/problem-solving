//10 solidures in circle
console.log("Battle Start!");

const solidure = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let health = solidure.map(() => 100);
let round = 1;

while (health.filter((h) => h > 0).length > 1) {
  console.log(`\nRound ${round}:`);

  for (let i = 0; i < solidure.length; i++) {
    if (health[i] <= 0) continue;

    let targetIndex = (i + 1) % solidure.length;

    while (health[targetIndex] <= 0) {
      targetIndex = (targetIndex + 1) % solidure.length;
      if (targetIndex === i) break;
    }

    if (targetIndex !== i && health[targetIndex] > 0) {
      const damage = Math.floor(Math.random() * 10) + 1;
      health[targetIndex] -= damage;
      if (health[targetIndex] < 0) health[targetIndex] = 0;
      console.log(
        `Soldier ${solidure[i]} attacks Soldier ${solidure[targetIndex]} for ${damage} damage. Target health: ${health[targetIndex]}`
      );
    }
  }

  round++;
}
const winnerIndex = health.findIndex((h) => h > 0);
if (winnerIndex !== -1) {
  console.log(
    `\nBattle is over! Soldier ${solidure[winnerIndex]} is the winner!`
  );
} else {
  console.log("\nAll soldiers are dead!");
}
