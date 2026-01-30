# IELTS System Backend

Backend API cho hệ thống quản lý trung tâm tiếng Anh.

## Công nghệ sử dụng
- Node.js
- Express.js
- MongoDB
- Mongoose

## Cấu trúc thư mục

```
ielts-system-backend/
├── src/
│   ├── config/          # Cấu hình (database, etc.)
│   ├── controllers/     # Xử lý logic của các routes
│   ├── models/          # Mongoose models/schemas
│   ├── routes/          # Định nghĩa API endpoints
│   ├── middlewares/     # Custom middlewares (auth, validation, etc.)
│   ├── services/        # Business logic layer
│   ├── utils/           # Utility functions
│   ├── validators/      # Input validation schemas
│   ├── app.js          # Express app configuration
│   └── server.js       # Entry point
├── tests/              # Unit tests & Integration tests
├── logs/               # Application logs
├── .env.example        # Environment variables template
├── .gitignore
└── package.json
```

## Giải thích các thư mục

### `/src/config`
Chứa các file cấu hình như kết nối database, configuration settings.

### `/src/models`
Định nghĩa Mongoose schemas và models cho MongoDB.
Ví dụ: User.model.js, Student.model.js, Course.model.js

### `/src/controllers`
Xử lý business logic cho các routes.
Ví dụ: userController.js, studentController.js

### `/src/routes`
Định nghĩa các API endpoints và gắn với controllers.
Ví dụ: user.routes.js, student.routes.js

### `/src/middlewares`
Custom middlewares như authentication, authorization, validation, error handling.

### `/src/services`
Tách business logic phức tạp ra khỏi controllers để code sạch hơn.

### `/src/validators`
Validation schemas cho input data.

### `/src/utils`
Các helper functions, utilities.

## Cài đặt

```bash
# Install dependencies
npm install

# Copy .env.example thành .env và cấu hình
cp .env.example .env

# Chạy development mode
npm run dev

# Chạy production mode
npm start
```

## Scripts cần thêm vào package.json

```json
"scripts": {
  "start": "node src/server.js",
  "dev": "nodemon src/server.js",
  "test": "jest"
}
```

## Ví dụ tạo module mới (Student)

1. **Model** (`src/models/Student.model.js`):
```javascript
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  // ... các fields khác
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
```

2. **Controller** (`src/controllers/student.controller.js`):
```javascript
const asyncHandler = require('../middlewares/asyncHandler');
const Student = require('../models/Student.model');

exports.getStudents = asyncHandler(async (req, res) => {
  const students = await Student.find();
  res.json({ success: true, data: students });
});
```

3. **Routes** (`src/routes/student.routes.js`):
```javascript
const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller');

router.get('/', studentController.getStudents);

module.exports = router;
```

4. **Import trong app.js**:
```javascript
const studentRoutes = require('./routes/student.routes');
app.use('/api/students', studentRoutes);
```
