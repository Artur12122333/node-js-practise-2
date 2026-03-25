const http = require('http')
const fs = require('fs')

// Порт приходить як перший аргумент
const port = process.argv[2]
// Шлях до файлу приходить як другий аргумент
const fileLocation = process.argv[3]

const server = http.createServer(function (req, res) {
  // 1. Додаємо заголовок, що ми віддаємо звичайний текст
  res.writeHead(200, { 'content-type': 'text/plain' })

  // 2. Створюємо потік читання файлу
  const src = fs.createReadStream(fileLocation)

  // 3. З'єднуємо потік файлу з відповіддю сервера (pipe)
  src.pipe(res)
})

// Слухаємо вказаний порт
server.listen(Number(port))