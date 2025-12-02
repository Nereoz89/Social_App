import moment from "moment";
import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getPosts = (req, res) => {
  const userId = req.query.userid;

  const token = req.cookies.accessToken;

  if (!token) return res.status(401).json("Non sei loggato!");

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q =
      userId !== "undefined"
        ? `SELECT p.*, u.id AS userid, u.name, u."profilePic" 
    FROM posts AS p
    JOIN users AS u ON (u.id = p.userid) WHERE p.userid= $1 ORDER BY p.createdat DESC`
        : `
    SELECT p.*, u.id AS userid, u.name, u."profilePic" 
    FROM posts AS p
    JOIN users AS u ON (u.id = p.userid)
    LEFT JOIN relationships AS r ON (p.userid = r.followeduserid) WHERE r.followeruserid=$1 OR p.userid=$2

    ORDER BY p.createdat DESC
  `;

    const values = userId !== "undefined" ? [userId] : [userInfo.id, userInfo.id];

    db.query(q, values, (err, data) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json(data.rows);
    });
  });
};

export const addPost = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");
  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "INSERT INTO posts (des,img,createdat,userid) VALUES ($1, $2, $3, $4);";

    const now = moment(Date.now()).format("YYYY-MM-DD HH:mm:ss");
    const values = [req.body.des, req.body.img, now, userInfo.id];

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Il post e' stato creato");
    });
  });
};

export const deletePost = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");
  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "DELETE FROM posts WHERE id=$1 AND userid=$2;";

    db.query(q, [req.params.id, userInfo.id], (err, data) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }
      if (data.rowCount > 0) return res.status(200).json("Il post e' stato eliminato");

      return res.status(403).json("Puoi eliminare solo i tuoi post");
    });
  });
};
