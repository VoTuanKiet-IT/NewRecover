// roleController.js
const Role = require('./schemas/role'); // Đảm bảo đường dẫn đúng đến file schema của bạn

// Hàm tạo mới một vai trò
async function createRole(roleData) {
    try {
        const newRole = new Role(roleData);
        await newRole.save();
        return newRole;
    } catch (error) {
        throw new Error(`Lỗi khi tạo vai trò: ${error.message}`);
    }
}

// Hàm lấy tất cả các vai trò, có thể tìm kiếm theo tên
async function getAllRoles(nameQuery = '') {
    try {
        const query = {};
        if (nameQuery) {
            // Sử dụng regex để tìm kiếm chứa chuỗi, không phân biệt chữ hoa/thường
            query.name = { $regex: nameQuery, $options: 'i' };
        }
        const roles = await Role.find(query);
        return roles;
    } catch (error) {
        throw new Error(`Lỗi khi lấy danh sách vai trò: ${error.message}`);
    }
}

// Hàm lấy vai trò theo ID
async function getRoleById(id) {
    try {
        const role = await Role.findById(id);
        if (!role) {
            throw new Error("Không tìm thấy vai trò");
        }
        return role;
    } catch (error) {
        throw new Error(`Lỗi khi lấy vai trò: ${error.message}`);
    }
}

// Hàm cập nhật vai trò theo ID
async function updateRole(id, updateData) {
    try {
        const updatedRole = await Role.findByIdAndUpdate(id, updateData, { new: true });
        if (!updatedRole) {
            throw new Error("Không tìm thấy vai trò để cập nhật");
        }
        return updatedRole;
    } catch (error) {
        throw new Error(`Lỗi khi cập nhật vai trò: ${error.message}`);
    }
}

// Hàm xóa mềm vai trò theo ID
async function softDeleteRole(id) {
    try {
        const deletedRole = await Role.findByIdAndUpdate(id, { isDelete: true }, { new: true });
        if (!deletedRole) {
            throw new Error("Không tìm thấy vai trò để xóa");
        }
        return deletedRole;
    } catch (error) {
        throw new Error(`Lỗi khi xóa vai trò: ${error.message}`);
    }
}

module.exports = {
    createRole,
    getAllRoles,
    getRoleById,
    updateRole,
    softDeleteRole
};