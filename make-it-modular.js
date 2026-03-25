const mymodule = require('./mymodule.js')

const dir = process.argv[2]
const filterStr = process.argv[3]

mymodule(dir, filterStr, function (err, list) {
  if (err) {
    // Якщо модуль повернув помилку, виводимо її
    return console.error('There was an error:', err)
  }

  // Виводимо кожен файл з нового рядка
  list.forEach(function (file) {
    console.log(file)
  })
})