import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getRelationships = (req, res) => {
  const q = "SELECT followeruserid FROM relationships WHERE followeduserid=$1";

  db.query(q, [req.query.followeduserid], (err, data) => {
    if (err) return res.status(500).json(err);

    return res.status(200).json(data.rows.map((relationship) => relationship.followeruserid));
  });
};

export const addRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");

  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "INSERT INTO relationships (followeruserid,followeduserid) values ($1,$2);";
    const followedId = req.body.followeduserid;

    if (!followedId) {
      return res.status(400).json("ID del seguito mancante: check frontend keys.");
    }
    const values = [userInfo.id, followedId];

    console.log("values relationship", values);

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Seguito");
    });
  });
};

export const deleteRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Non sei loggato!");
  jwt.verify(token, "secretkey", (err, userInfo) => {
    if (err) return res.status(403).json("Token non valido!");

    const q = "DELETE FROM relationships WHERE followeruserid = $1 AND followeduserid = $2;";

    const values = [userInfo.id, req.query.userid];

    console.log("Tentativo di DELETE: Follower:", userInfo.id, "Followed:", req.query.userid);

    if (!req.query.userid) {
      return res.status(400).json("ID utente seguito mancante nell'URL.");
    }

    db.query(q, values, (err) => {
      if (err) {
        console.error("Errore nella query al database:", err);
        return res.status(500).json({ error: "Qualcosa è andato storto sul server", details: err.message });
      }

      return res.status(200).json("Non seguito");
    });
  });
};
