var express = require('express');
var router = express.Router();
let Role = require('../schemas/Role'); // Import trực tiếp model Role

/* GET: Lấy danh sách tất cả vai trò, có tìm kiếm theo tên vai trò */
router.get('/', async function(req, res, next) {
    try {
        const searchQuery = req.query.search || '';
        const query = {};
        if (searchQuery) {
            query.name = { $regex: searchQuery, $options: 'i' };
        }
        const roles = await Role.find(query);
        res.send({ success: true, data: roles });
    } catch (error) {
        res.status(500).send({ success: false, data: error.message });
    }
});

/* GET: Lấy thông tin một vai trò theo ID */
router.get('/:id', async function(req, res, next) {
    try {
        const role = await Role.findById(req.params.id);
        if (!role) {
            return res.status(404).send({ success: false, data: "Không tìm thấy vai trò" });
        }
        res.send({ success: true, data: role });
    } catch (error) {
        res.status(404).send({ success: false, data: "ID không hợp lệ" });
    }
});

/* POST: Tạo một vai trò mới */
router.post('/', async function(req, res, next) {
    try {
        const newRole = new Role(req.body);
        await newRole.save();
        res.status(201).send({ success: true, data: newRole });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

/* PUT: Cập nhật thông tin vai trò theo ID */
router.put('/:id', async function(req, res, next) {
    try {
        const updatedRole = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedRole) {
            return res.status(404).send({ success: false, data: "Không tìm thấy vai trò để cập nhật" });
        }
        res.send({ success: true, data: updatedRole });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

/* DELETE: Xóa mềm vai trò theo ID */
router.delete('/:id', async function(req, res, next) {
    try {
        const deletedRole = await Role.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
        if (!deletedRole) {
            return res.status(404).send({ success: false, data: "Không tìm thấy vai trò để xóa" });
        }
        res.send({ success: true, data: deletedRole });
    } catch (error) {
        res.status(400).send({ success: false, data: error.message });
    }
});

module.exports = router;