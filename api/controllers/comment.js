import { db } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

export const getComments = (req, res) => {
  const q = `
        SELECT c.*, u.id AS userId, u.name, u."profilePic" 
        FROM comments AS c
        JOIN users AS u ON (u.id = c.userid)
    WHERE c.postid=$1
    
        ORDER BY c.createdat DESC
      `;

  db.query(q, [req.query.postid], (err, data) => {
    if (err) {
      console.error("Errore nella query al database:", err);
      return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
    }

    return res.status(200).json(data.rows);
  });
};

export const addComment = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");
  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "INSERT INTO comments (des,createdat,userid,postid) VALUES ($1, $2, $3, $4);";

    const now = moment(Date.now()).format("YYYY-MM-DD HH:mm:ss");
    const values = [req.body.des, now, userInfo.id, req.body.postid];

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Il commento e' stato creato");
    });
  });
};
