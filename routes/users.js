var express = require('express');
var router = express.Router();
let User = require('../schemas/User'); // Import trực tiếp model User
let Role = require('../schemas/Role'); // Import model Role để sử dụng khi cần

/* GET: Lấy danh sách tất cả người dùng, có tìm kiếm theo username hoặc fullname */
router.get('/', async function(req, res, next) {
    try {
        const searchQuery = req.query.search || '';
        const query = {};
        if (searchQuery) {
            query.$or = [
                { username: { $regex: searchQuery, $options: 'i' } },
                { fullName: { $regex: searchQuery, $options: 'i' } }
            ];
        }
        const users = await User.find(query).populate('role');
        res.send({ success: true, data: users });
    } catch (error) {
        res.status(500).send({ success: false, data: error.message });
    }
});

/* GET: Lấy thông tin một người dùng theo ID */
router.get('/:id', async function(req, res, next) {
    try {
        const user = await User.findById(req.params.id).populate('role');
        if (!user) {
            return res.status(404).send({ success: false, data: "Không tìm thấy người dùng" });
        }
        res.send({ success: true, data: user });
    } catch (error) {
        res.status(404).send({ success: false, data: "ID không hợp lệ" });
    }
});

/* POST: Tạo một người dùng mới */
router.post('/', async function(req, res, next) {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).send({ success: true, data: newUser });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

/* PUT: Cập nhật thông tin người dùng theo ID */
router.put('/:id', async function(req, res, next) {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedUser) {
            return res.status(404).send({ success: false, data: "Không tìm thấy người dùng để cập nhật" });
        }
        res.send({ success: true, data: updatedUser });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

/* DELETE: Xóa mềm người dùng theo ID */
router.delete('/:id', async function(req, res, next) {
    try {
        const deletedUser = await User.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
        if (!deletedUser) {
            return res.status(404).send({ success: false, data: "Không tìm thấy người dùng để xóa" });
        }
        res.send({ success: true, data: deletedUser });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

module.exports = router;