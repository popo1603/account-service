const jwt = require('jsonwebtoken');
const User = require('../../models/user.model');

// Verify token và require authentication
module.exports.verifyToken = async (req, res, next) => {
  try {
    let token = null;

    // 1. Check Authorization header first (for API calls from frontend)
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    // 2. Fallback to cookie (for SSR pages)
    if (!token && req.cookies) {
      token = req.cookies.tokenUser;
    }

    // 3. No token found
    if (!token) {
      return res.status(401).json({ 
        code: 'error', 
        message: 'Unauthorized - No token provided' 
      });
    }

    // 4. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, email } = decoded;

    // 5. Find user in database
    const existUser = await User.findOne({
      _id: id,
      email: email,
      status: 'active',
      deleted: false
    });

    if (!existUser) {
      if (req.cookies) res.clearCookie('tokenUser');
      return res.status(401).json({ 
        code: 'error', 
        message: 'Unauthorized - User not found or inactive' 
      });
    }

    // 6. Attach user to request
    req.user = existUser;
    res.locals.user = existUser;

    next();
  } catch (error) {
    console.error('Token verification error:', error.message);
    
    if (req.cookies) res.clearCookie('tokenUser');
    
    return res.status(401).json({ 
      code: 'error', 
      message: 'Unauthorized - Invalid token',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}

// Check if user is logged in (optional middleware)
module.exports.checkUserLogin = async (req, res, next) => {
  try {
    let token = null;
    
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
    
    if (!token && req.cookies) {
      token = req.cookies.tokenUser;
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { id, email } = decoded;

        const existUser = await User.findOne({
          _id: id,
          email: email,
          status: 'active',
          deleted: false
        });

        if (existUser) {
          res.locals.user = existUser;
          req.user = existUser;
        }
      } catch (error) {
        // Token invalid, but continue without user
        console.log('Optional auth check failed:', error.message);
      }
    }

    next();
  } catch (error) {
    next();
  }
}