"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const user_repository_1 = require("../repositories/user.repository");
const password_1 = require("../../../utils/password");
const jwt_1 = require("../../../utils/jwt");
const errors_1 = require("../../../utils/errors");
class AuthService {
    userRepository;
    constructor() {
        this.userRepository = new user_repository_1.UserRepository();
    }
    async register(userData) {
        if (!userData.password) {
            throw new errors_1.BadRequestError('Password is required');
        }
        const existingUser = await this.userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new errors_1.ConflictError('A user with this email address already exists');
        }
        const passwordHash = await (0, password_1.hashPassword)(userData.password);
        const newUser = await this.userRepository.create({
            name: userData.name,
            email: userData.email,
            passwordHash,
            role: userData.role,
        });
        const token = (0, jwt_1.generateToken)({
            userId: newUser._id.toString(),
            email: newUser.email,
            role: newUser.role,
        });
        return { user: newUser, token };
    }
    async login(loginData) {
        if (!loginData.password) {
            throw new errors_1.BadRequestError('Password is required');
        }
        const user = await this.userRepository.findByEmail(loginData.email);
        if (!user) {
            throw new errors_1.UnauthorizedError('Invalid email or password');
        }
        const isPasswordValid = await (0, password_1.verifyPassword)(loginData.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new errors_1.UnauthorizedError('Invalid email or password');
        }
        const token = (0, jwt_1.generateToken)({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
        });
        return { user, token };
    }
    async getCurrentUser(id) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new errors_1.UnauthorizedError('User session is invalid');
        }
        return user;
    }
    async getAllUsers() {
        return this.userRepository.getAllUsers();
    }
}
exports.AuthService = AuthService;
