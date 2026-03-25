const fs = require('fs')
const path = require('path')

const folder = process.argv[2] // Шлях до папки
const ext = '.' + process.argv[3] // Розширення (програма передає його без крапки, тому ми її додаємо)

// fs.readdir читає список файлів у папці асинхронно
fs.readdir(folder, function (err, list) {
  if (err) return console.error(err)

  // Перебираємо кожен файл у списку
  list.forEach(function (file) {
    // path.extname повертає розширення файлу (наприклад, '.txt')
    if (path.extname(file) === ext) {
      console.log(file)
    }
  })
})