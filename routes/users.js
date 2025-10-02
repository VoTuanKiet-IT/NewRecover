var express = require('express');
var router = express.Router();
let userController = require('../controllers/userController');


/* Lấy danh sách tất cả người dùng */
router.get('/', async function(req, res, next) {
    try {
        // Gọi hàm từ controller để xử lý logic
        let users = await userController.getAllUsers(req.query.search);
        res.send({
            success: true,
            data: users
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            data: error.message
        });
    }
});

/* Lấy thông tin một người dùng theo ID */
router.get('/:id', async function(req, res, next) {
    try {
        let user = await userController.getUserById(req.params.id);
        res.send({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(404).send({
            success: false,
            data: error.message
        });
    }
});

/* Tạo một người dùng mới */
router.post('/', async function(req, res, next) {
    try {
        let newUser = await userController.createUser(req.body);
        res.status(201).send({
            success: true,
            data: newUser
        });
    } catch (error) {
        res.status(400).send({
            success: false,
            data: error.message
        });
    }
});

/* Cập nhật thông tin người dùng theo ID */
router.put('/:id', async function(req, res, next) {
    try {
        let updatedUser = await userController.updateUser(req.params.id, req.body);
        res.send({
            success: true,
            data: updatedUser
        });
    } catch (error) {
        res.status(400).send({
            success: false,
            data: error.message
        });
    }
});

/* Xóa người dùng theo ID (Xóa mềm) */
router.delete('/:id', async function(req, res, next) {
    try {
        let deletedUser = await userController.softDeleteUser(req.params.id);
        res.send({
            success: true,
            data: deletedUser
        });
    } catch (error) {
        res.status(400).send({
            success: false,
            data: error.message
        });
    }
});

module.exports = router;