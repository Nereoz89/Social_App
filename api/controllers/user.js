import jwt from "jsonwebtoken";
import { db } from "../connect.js";

export const getUser = (req, res) => {
  const userId = req.params.userId;

  const q = "SELECT * FROM users WHERE id=$1";

  db.query(q, [userId], (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.rows.length === 0) {
      return res.status(404).json("Utente non trovato!");
    }

    const { password, ...info } = data.rows[0];
    return res.json(info);
  });
};

export const updateUser = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = `UPDATE users SET name=$1,city=$2,website=$3,"profilePic"=$4,"coverPic"=$5 WHERE id=$6`;

    db.query(
      q,
      [req.body.name, req.body.city, req.body.website, req.body.coverPic, req.body.profilePic, userInfo.id],
      (err, data) => {
        if (err) {
          console.error("Errore SQL UPDATE:", err);
          return res.status(500).json(err);
        }
        if (data.rowCount > 0) {
          return res.status(200).json("Aggiornamento riuscito!");
        }
        return res.status(403).json("Puoi aggiornare solo il tuo profilo!");
      }
    );
  });
};
