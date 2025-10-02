// userController.js
const User = require('../schemas/User'); // Đảm bảo đường dẫn đúng đến file schema của bạn

// Hàm tạo mới một người dùng
async function createUser(userData) {
    try {
        const newUser = new User(userData);
        await newUser.save();
        return newUser;
    } catch (error) {
        throw new Error(`Lỗi khi tạo người dùng: ${error.message}`);
    }
}

// Hàm lấy tất cả người dùng, có thể tìm kiếm theo username hoặc fullname
async function getAllUsers(searchQuery = '') {
    try {
        const query = {};
        if (searchQuery) {
            // Sử dụng $or để tìm kiếm một trong hai trường
            query.$or = [
                { username: { $regex: searchQuery, $options: 'i' } },
                { fullName: { $regex: searchQuery, $options: 'i' } }
            ];
        }
        // Lấy tất cả người dùng, có populate để lấy thông tin vai trò
        const users = await User.find(query).populate('role');
        return users;
    } catch (error) {
        throw new Error(`Lỗi khi lấy danh sách người dùng: ${error.message}`);
    }
}

// Hàm lấy người dùng theo ID
async function getUserById(id) {
    try {
        // Có populate để lấy thông tin vai trò đầy đủ
        const user = await User.findById(id).populate('role'); 
        if (!user) {
            throw new Error("Không tìm thấy người dùng");
        }
        return user;
    } catch (error) {
        throw new Error(`Lỗi khi lấy người dùng: ${error.message}`);
    }
}

// Hàm lấy người dùng theo username
async function getUserByUsername(username) {
    try {
        // Có populate để lấy thông tin vai trò đầy đủ
        const user = await User.findOne({ username }).populate('role');
        if (!user) {
            throw new Error("Không tìm thấy người dùng");
        }
        return user;
    } catch (error) {
        throw new Error(`Lỗi khi lấy người dùng: ${error.message}`);
    }
}

// Hàm cập nhật người dùng theo ID
async function updateUser(id, updateData) {
    try {
        const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
        if (!updatedUser) {
            throw new Error("Không tìm thấy người dùng để cập nhật");
        }
        return updatedUser;
    } catch (error) {
        throw new Error(`Lỗi khi cập nhật người dùng: ${error.message}`);
    }
}

// Hàm xóa mềm người dùng theo ID
async function softDeleteUser(id) {
    try {
        const deletedUser = await User.findByIdAndUpdate(id, { isDelete: true }, { new: true });
        if (!deletedUser) {
            throw new Error("Không tìm thấy người dùng để xóa");
        }
        return deletedUser;
    } catch (error) {
        throw new Error(`Lỗi khi xóa người dùng: ${error.message}`);
    }
}

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    getUserByUsername,
    updateUser,
    softDeleteUser
};