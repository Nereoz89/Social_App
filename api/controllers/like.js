import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getLikes = (req, res) => {
  const q = "SELECT userid FROM likes WHERE postid=$1";

  db.query(q, [req.query.postid], (err, data) => {
    if (err) return res.status(500).json(err);

    return res.status(200).json(data.rows.map((like) => like.userid));
  });
};

export const addLike = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "INSERT INTO likes (userid,postid) values ($1,$2);";

    const values = [userInfo.id, req.body.postid];

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Mi piace applicato");
    });
  });
};

export const deleteLike = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");
  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "DELETE FROM likes WHERE userid = $1 AND postid = $2;";

    const values = [userInfo.id, req.query.postid];

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Mi piace eliminato");
    });
  });
};
