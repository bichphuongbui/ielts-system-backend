const asyncHandler = require('../middlewares/asyncHandler');
const User = require('../models/User.model');
const ResponseHandler = require('../utils/response');

// @desc    Get all users
// @route   GET /api/users
// @access  Public (sẽ thêm authentication sau)
exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  ResponseHandler.success(res, users, 'Lấy danh sách users thành công');
});

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Public
exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy user');
  }
  
  ResponseHandler.success(res, user, 'Lấy thông tin user thành công');
});

// @desc    Create new user
// @route   POST /api/users
// @access  Public
exports.createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  
  // Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('Email đã được sử dụng');
  }
  
  const user = await User.create({
    name,
    email,
    password, // Nên hash password trước khi lưu (dùng bcrypt)
    role
  });
  
  ResponseHandler.success(res, user, 'Tạo user thành công', 201);
});

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Public
exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  
  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy user');
  }
  
  ResponseHandler.success(res, user, 'Cập nhật user thành công');
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Public
exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  
  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy user');
  }
  
  ResponseHandler.success(res, null, 'Xóa user thành công');
});
