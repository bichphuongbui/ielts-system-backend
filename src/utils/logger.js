const fs = require('fs');
const path = require('path');

// Tạo logs directory nếu chưa có
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logger = {
  info: (message) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] INFO: ${message}\n`;
    console.log(log);
    fs.appendFileSync(path.join(logsDir, 'app.log'), log);
  },
  
  error: (message, error) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] ERROR: ${message}\n${error ? error.stack : ''}\n`;
    console.error(log);
    fs.appendFileSync(path.join(logsDir, 'error.log'), log);
  },
  
  warn: (message) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] WARN: ${message}\n`;
    console.warn(log);
    fs.appendFileSync(path.join(logsDir, 'app.log'), log);
  }
};

module.exports = logger;
