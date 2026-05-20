import { UserModel } from './user.model';
import { IUserDocument, IUser } from '../types/auth.types';

export class UserRepository {
  async findByEmail(email: string): Promise<IUserDocument | null> {
    return UserModel.findOne({ email: email.toLowerCase() });
  }

  async findById(id: string): Promise<IUserDocument | null> {
    return UserModel.findById(id);
  }

  async create(userData: Partial<IUser>): Promise<IUserDocument> {
    const user = new UserModel(userData);
    return user.save();
  }

  async getAllUsers(): Promise<IUserDocument[]> {
    return UserModel.find({}, 'name email role createdAt');
  }
}
