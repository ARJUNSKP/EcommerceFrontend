const {
  getUserByEmail,
  CreateNewUser,
  findUserByEmail,
  findUserByRefreshToken,
} = require("../service/userService");
const {
  generateToken,
  generateRefreshToken,
  varifyToken,
} = require("../utlits/generateToken");
const { sendSuccess } = require("../utlits/ResponseFormat");
const { userSchema } = require("./Validator");
const bcrypt = require("bcrypt");

const CreateUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const { error } = userSchema.validate({
      user_name: name,
      user_email: email,
      user_password: password,
      user_role: role,
    });

    if (error) {
      return next(error);
    }

    const user = getUserByEmail(email);

    if (!user) {
      return sendSuccess(res, {
        status: 200,
        resultType: 1,
        message: "User Already exist",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const resultData = CreateNewUser({ name, email, hashedPassword });

    if (!resultData) {
      sendSuccess(res, {
        status: 201,
        resultType: 2,
        message: "Sql Error",
      });
    }

    sendSuccess(res, {
      status: 201,
      resultType: 0,
      data: resultData,
      message: "User created",
    });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        resultType: 1,
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.user_password);
    if (!isMatch) {
      return res.status(200).json({
        resultType: 1,
        success: false,
        message: "Invalid email or password",
      });
    }

    const accessToken = generateToken(user);
    const refreshToken = await generateRefreshToken(user);

    res.status(200).json({
      success: true,
      resultType: 0,
      accessToken,
      userRole: user?.role,
      refreshToken,
    });
  } catch (error) {
    next(error);
  }
};

const refreshTokenGen = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      res.status(200).json({
        success: false,
        resultType: 1,
        message: "Invalid email or password",
      });
    }
    const response = await findUserByRefreshToken();

    if (!response) {
      res.status(200).json({
        success: false,
        resultType: 1,
        message: "invalid refresh token",
      });
    }

    const verifyToken = await varifyToken(refreshToken);
    if (!verifyToken) {
      res.status(401).json({
        success: false,
        resultType: 1,
        message: "refresh token expaired",
      });
    }
    const accessToken = generateToken(verifyToken?.user_id);

    res.status(200).json({
      success: true,
      resultType: 0,
      data: accessToken,
      message: "refresh token expaired",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  CreateUser,
  loginUser,
    refreshTokenGen,
};
