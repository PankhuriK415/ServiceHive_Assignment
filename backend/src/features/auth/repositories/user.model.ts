import mongoose, { Schema } from 'mongoose';
import { IUserDocument } from '../types/auth.types';

const UserSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['Admin', 'Sales'],
      required: true,
      default: 'Sales',
    },
  },
  {
    timestamps: true,
  }
);

// Remove sensitive info when converting to JSON
UserSchema.set('toJSON', {
  transform: (_doc, ret: any) => {
    delete ret.passwordHash;
    delete ret.__v;
    return ret;
  },
});

export const UserModel = mongoose.model<IUserDocument>('User', UserSchema);
export default UserModel;
