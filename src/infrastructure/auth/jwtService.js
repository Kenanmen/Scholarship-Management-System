import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

// JWT Service for token generation and verification
export class JWTService {
  /**
   * Generate access token
   * @param {Object} payload - Token payload (usually { userId, email, role })
   * @returns {string} - JWT token
   */
  static generateToken(payload) {
    return jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN
    });
  }

  /**
   * Verify and decode token
   * @param {string} token - JWT token
   * @returns {Object|null} - Decoded payload or null if invalid
   */
  static verifyToken(token) {
    try {
      return jwt.verify(token, env.JWT_SECRET);
    } catch (error) {
      return null;
    }
  }

  /**
   * Extract token from Authorization header
   * @param {string} authHeader - Authorization header (format: "Bearer <token>")
   * @returns {string|null} - Token or null
   */
  static extractTokenFromHeader(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    
    return authHeader.substring(7);
  }
}

