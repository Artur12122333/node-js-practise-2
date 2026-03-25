const http = require('http')

const url = process.argv[2]

http.get(url, function (response) {
  // Встановлюємо кодування, щоб отримувати рядки, а не об'єкти Buffer
  response.setEncoding('utf8')
  
  // Коли приходять дані, просто виводимо їх у консоль
  response.on('data', console.log)
  
  // Обробка помилок (гарна практика)
  response.on('error', console.error)
}).on('error', console.error)