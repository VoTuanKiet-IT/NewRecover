let mongoose = require('mongoose');

// Import model Role để sử dụng trong User Schema
const Role = require('./Role'); 

let userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Tên người dùng không được để trống"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Mật khẩu không được để trống"]
    },
    email: {
        type: String,
        required: [true, "Email không được để trống"],
        unique: true
    },
    fullName: {
        type: String,
        default: ""
    },
    avatarUrl: {
        type: String,
        default: ""
    },
    status: {
        type: Boolean,
        default: false
    },
    // Liên kết với model Role
    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Role' 
    },
    loginCount: {
        type: Number,
        default: 0,
        min: [0, "Số lần đăng nhập không được nhỏ hơn 0"]
    },
    isDelete: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);