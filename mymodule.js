const fs = require('fs')
const path = require('path')

module.exports = function (dir, filterStr, callback) {
  fs.readdir(dir, function (err, list) {
    if (err) {
      // Якщо сталася помилка, ми відразу передаємо її в callback
      return callback(err)
    }

    // Фільтруємо список файлів
    const filteredList = list.filter(function (file) {
      return path.extname(file) === '.' + filterStr
    })

    // Викликаємо callback без помилки (null) і передаємо результат
    callback(null, filteredList)
  })
}