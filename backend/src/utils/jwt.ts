import jwt from 'jsonwebtoken';
import { ITokenPayload } from '../features/auth/types/auth.types';

const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET env variable is not set!');
  }
  return secret;
};

export const generateToken = (payload: ITokenPayload): string => {
  const secret = getSecret();
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  return jwt.sign({ ...payload }, secret, { expiresIn: expiresIn as any });
};

export const verifyToken = (token: string): ITokenPayload => {
  const secret = getSecret();
  return jwt.verify(token, secret) as ITokenPayload;
};
