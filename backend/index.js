import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(cors());

const PORT = 4000;

const quranPath = path.resolve(
  "../shared/data/quran.json"
);

const quran = JSON.parse(
  fs.readFileSync(quranPath, "utf-8")
);

app.get("/api/ayah/:surah/:ayah", (req, res) => {
  const { surah, ayah } = req.params;

  if (
    quran[surah] &&
    quran[surah][ayah]
  ) {
    res.json(quran[surah][ayah]);
  } else {
    res.status(404).json({
      error: "Ayah not found"
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Backend running on http://localhost:${PORT}`
  );
});
