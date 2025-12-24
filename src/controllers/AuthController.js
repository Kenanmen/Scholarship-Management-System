import { RegisterUser } from '../usecases/auth/RegisterUser.js';
import { LoginUser } from '../usecases/auth/LoginUser.js';
import { HTTP_STATUS } from '../config/constants.js';

// Auth Controller
export class AuthController {
  // Register new user
  static async register(req, res) {
    try {
      const { email, password, role } = req.body;

      const registerUser = new RegisterUser();
      const result = await registerUser.execute({ email, password, role });

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: result,
        message: result.message
      });
    } catch (error) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        message: error.message || 'Registration failed'
      });
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      const loginUser = new LoginUser();
      const result = await loginUser.execute({ email, password });

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: result,
        message: result.message
      });
    } catch (error) {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({
        success: false,
        message: error.message || 'Login failed'
      });
    }
  }

  // Get current user profile (requires authentication)
  static async getProfile(req, res) {
    try {
      // User is attached to req by authMiddleware
      const user = req.user;

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: {
          user: user.toPublicJSON()
        }
      });
    } catch (error) {
      res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || 'Failed to get profile'
      });
    }
  }
}

