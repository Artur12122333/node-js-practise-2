const http = require('http')

const server = http.createServer(function (req, res) {
  // Використовуємо стандартний URL парсер
  const url = new URL(req.url, 'http://example.com')
  const iso = url.searchParams.get('iso')
  
  if (!iso) return res.end()
  
  const time = new Date(iso)
  let result

  if (url.pathname === '/api/parsetime') {
    result = {
      hour: time.getHours(),
      minute: time.getMinutes(),
      second: time.getSeconds()
    }
  } else if (url.pathname === '/api/unixtime') {
    result = {
      unixtime: time.getTime()
    }
  }

  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
  } else {
    res.writeHead(404)
    res.end()
  }
})

// Обов'язково Number() для порту
server.listen(Number(process.argv[2]))