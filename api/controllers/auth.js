import { db } from "../connect.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, email, password, name } = req.body;

    const checkQuery = "SELECT * FROM users WHERE username = $1";
    const checkResult = await db.query(checkQuery, [username]);

    if (checkResult.rows.length > 0) {
      return res.status(409).json("User already exists!");
    }

    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    const insertQuery = `
      INSERT INTO users (username, email, password, name)
      VALUES ($1, $2, $3, $4)
    `;
    await db.query(insertQuery, [username, email, hashedPassword, name]);

    return res.status(200).json("User has been created.");
  } catch (err) {
    console.error("Registration error:", err);
    return res.status(500).json("Something went wrong.");
  }
};

export const login = (req, res) => {
  const checkQuery = "SELECT * FROM users WHERE username=$1";
  db.query(checkQuery, [req.body.username], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.rows.length === 0) return res.status(404).json("User not found!");

    const user = data.rows[0];

    const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
    if (!isPasswordCorrect) return res.status(400).json("Wrong password!");

    const token = jwt.sign({ id: user.id }, "secretkey");

    const { password, ...others } = user;

    res
      .cookie("accessToken", token, {
        httpOnly: true,
      })
      .status(200)
      .json(others);
  });
};

export const logout = (req, res) => {
  res
    .clearCookie("accesToken", {
      secure: true,
      sameSite: "none",
    })
    .status(200)
    .json("User has benn logged out.");
};
