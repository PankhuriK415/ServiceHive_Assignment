"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const user_model_1 = require("./user.model");
class UserRepository {
    async findByEmail(email) {
        return user_model_1.UserModel.findOne({ email: email.toLowerCase() });
    }
    async findById(id) {
        return user_model_1.UserModel.findById(id);
    }
    async create(userData) {
        const user = new user_model_1.UserModel(userData);
        return user.save();
    }
    async getAllUsers() {
        return user_model_1.UserModel.find({}, 'name email role createdAt');
    }
}
exports.UserRepository = UserRepository;
