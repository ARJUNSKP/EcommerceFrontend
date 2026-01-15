const pool = require("../config/dbConnection");

exports.getUserByEmail = async (email) => {
  const result = await pool.query("SELECT * FROM users WHERE user_email = $1", [
    email,
  ]);
  return result.rows[0];
};

exports.CreateNewUser = async ({ name, email, hashedPassword }) => {
  const newUser = await pool.query(
    `INSERT INTO users (user_name, user_email, user_password)
       VALUES ($1, $2, $3)
       RETURNING user_id, user_name, user_email`,
    [name, email, hashedPassword]
  );
  return newUser;
};

exports.findUserById = async (user_id) => {
  const user = await pool.query(
    `SELECT user_id, user_email, role FROM users WHERE user_id =$1`,
    [user_id]
  );
  return user;
};

exports.findUserByEmail = async (email) => {
  const rows = await pool.query(
    "SELECT user_id, user_email, user_password, role FROM users WHERE user_email = $1",
    [email]
  );
  return rows?.rows[0];
};

exports.findUserByRefreshToken = async (user_refreshtoken) => {
  const rows = await pool.query(
    "SELECT user_id, user_email, user_password, role, user_refreshtoken FROM users WHERE user_refreshtoken = $1",
    [user_refreshtoken]
  );
  return rows?.rows[0];
};

exports.updateRefreshToken = async (userId ,refreshToken  ) => {
  const updatedUserToken = await pool.query(
    "UPDATE users SET user_refreshtoken = $1 WHERE user_id = $2",
    [refreshToken, userId]
  );
  return updatedUserToken;
};
