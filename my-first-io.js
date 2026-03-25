// 1. Підключаємо вбудований модуль 'fs' (file system)
const fs = require('fs');

// 2. Отримуємо шлях до файлу з аргументів командного рядка
// Шлях передається як перший аргумент після назви нашого скрипту
const filePath = process.argv[2];

// 3. Читаємо файл синхронно. Це повертає об'єкт Buffer
const contents = fs.readFileSync(filePath);

// 4. Перетворюємо Buffer у звичайний рядок (string) 
// і розбиваємо його на масив за символом нового рядка '\n'
const lines = contents.toString().split('\n');

// 5. Кількість знаків '\n' — це довжина масиву мінус 1
// (оскільки в кінці файлу learnyounode зазвичай немає останнього '\n')
console.log(lines.length - 1);