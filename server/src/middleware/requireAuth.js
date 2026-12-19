import { COOKIE_NAME, clearSessionCookie, verifyToken } from '../services/session.js';
import { findPublicById } from '../repositories/brokerRepository.js';

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.status(401).json({ error: 'Não autenticado' });

  try {
    const { sub } = verifyToken(token);
    const broker = await findPublicById(sub);
    if (!broker) throw new Error('corretor inativo');
    req.broker = broker;
    next();
  } catch {
    clearSessionCookie(res);
    res.status(401).json({ error: 'Sessão inválida ou expirada' });
  }
}
