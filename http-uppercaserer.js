const http = require('http')
const map = require('through2-map')

const server = http.createServer(function (req, res) {
  // Перевіряємо, чи це POST запит
  if (req.method !== 'POST') {
    return res.end('Send me a POST\n')
  }

  // Використовуємо pipe для трансформації потоку даних
  req.pipe(map(function (chunk) {
    return chunk.toString().toUpperCase()
  })).pipe(res)
})

server.listen(Number(process.argv[2]))