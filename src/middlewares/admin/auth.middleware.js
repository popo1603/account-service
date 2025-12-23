const jwt = require('jsonwebtoken');
const AccountAdmin = require('../../models/account-admin.model');

// Accept token from cookie `token` or `Authorization: Bearer <token>` header
module.exports.verifyToken = async (req, res, next) => {
  try {
    let token = null;

    // Check Authorization header first
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    // fallback to cookie
    if (!token && req.cookies) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ code: 'error', message: 'Unauthorized' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, email } = decoded;

    const existAccount = await AccountAdmin.findOne({
      _id: id,
      email: email,
      status: 'active'
    });

    if (!existAccount) {
      if (req.cookies) res.clearCookie('token');
      return res.status(401).json({ code: 'error', message: 'Unauthorized' });
    }

    req.account = existAccount;
    res.locals.account = existAccount;

    next();
  } catch (error) {
    if (req.cookies) res.clearCookie('token');
    return res.status(401).json({ code: 'error', message: 'Unauthorized' });
  }
}
