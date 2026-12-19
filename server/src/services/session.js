import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const COOKIE_NAME = 'phong_session';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function signToken(brokerId) {
  return jwt.sign({ sub: String(brokerId) }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
    algorithm: 'HS256',
  });
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
}

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: env.isProd,
  path: '/',
};

export function setSessionCookie(res, brokerId) {
  res.cookie(COOKIE_NAME, signToken(brokerId), { ...cookieOptions, maxAge: WEEK_MS });
}

export function clearSessionCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions);
}
