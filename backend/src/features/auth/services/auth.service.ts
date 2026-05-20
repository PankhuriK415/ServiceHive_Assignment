import { UserRepository } from '../repositories/user.repository';
import { hashPassword, verifyPassword } from '../../../utils/password';
import { generateToken } from '../../../utils/jwt';
import { IUser, IUserDocument } from '../types/auth.types';
import { BadRequestError, ConflictError, UnauthorizedError } from '../../../utils/errors';

export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(userData: Omit<IUser, 'passwordHash' | 'createdAt' | 'updatedAt'> & { password?: string }): Promise<{ user: IUserDocument; token: string }> {
    if (!userData.password) {
      throw new BadRequestError('Password is required');
    }

    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new ConflictError('A user with this email address already exists');
    }

    const passwordHash = await hashPassword(userData.password);

    const newUser = await this.userRepository.create({
      name: userData.name,
      email: userData.email,
      passwordHash,
      role: userData.role,
    });

    const token = generateToken({
      userId: newUser._id.toString(),
      email: newUser.email,
      role: newUser.role,
    });

    return { user: newUser, token };
  }

  async login(loginData: { email: string; password?: string }): Promise<{ user: IUserDocument; token: string }> {
    if (!loginData.password) {
      throw new BadRequestError('Password is required');
    }

    const user = await this.userRepository.findByEmail(loginData.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await verifyPassword(loginData.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    return { user, token };
  }

  async getCurrentUser(id: string): Promise<IUserDocument> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new UnauthorizedError('User session is invalid');
    }
    return user;
  }

  async getAllUsers(): Promise<IUserDocument[]> {
    return this.userRepository.getAllUsers();
  }
}
