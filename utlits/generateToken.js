const jwt = require("jsonwebtoken");
const { updateRefreshToken } = require("../service/userService");

const generateToken = (user) => {
  return jwt.sign(
    { id: user?.user_id, role: user.user_name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};

const generateRefreshToken = async (user) => {
  const token = jwt.sign(
    { id: user?.user_id, role: user.user_name },
    process.env.JWT_REFRESH,
    { expiresIn: process.env.JWT_REFRESH_EXP }
  );
  const response = await updateRefreshToken(user?.user_id, token);
  if (response) {
    return token;
  }
};

const varifyToken = async (token) => {
    const decoded = jwt.verify(
      token,
      process.env.REFRESH_TOKEN_SECRET
    );
    return decoded
}



module.exports = {
  generateToken,
  generateRefreshToken,
  varifyToken
};
