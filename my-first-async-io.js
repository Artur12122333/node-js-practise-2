const fs = require('fs')

// Отримуємо шлях до файлу
const file = process.argv[2]

// Читаємо файл асинхронно
// 'utf8' автоматично перетворить вміст на рядок (String)
fs.readFile(file, 'utf8', function (err, contents) {
  if (err) {
    return console.error(err)
  }
  
  // Рахуємо кількість переносів рядка
  const lines = contents.split('\n').length - 1
  console.log(lines)
})