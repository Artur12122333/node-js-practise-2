let result = 0;

// Ми починаємо з 2-го індексу, бо process.argv[0] — це шлях до node,
// а process.argv[1] — це шлях до твого файлу.
for (let i = 2; i < process.argv.length; i++) {
  // Перетворюємо рядок на число за допомогою Number() і додаємо до суми
  result += Number(process.argv[i]);
}

console.log(result);