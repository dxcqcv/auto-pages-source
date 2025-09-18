//get current project name
const path = require('path')
const os = require('os')
const sep = os.platform().indexOf('win32') > -1 ? '\\' : '/'
const projectName = path.resolve(__dirname, '..').split(sep)[path.resolve(__dirname, '..').split(sep).length - 1];

module.exports = projectName 
