import { Document } from 'mongoose';

export type UserRole = 'Admin' | 'Sales';

export interface IUser {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export interface IUserDocument extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}
