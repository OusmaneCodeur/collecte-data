const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes API
const personRoutes = require("./routes/personRoutes");
app.use("/api/persons", personRoutes);

// MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connecté"))
    .catch(err => console.log(err));

// Servir React
app.use(express.static(path.join(__dirname, "public/build")));

// ✅ Catch-all compatible Express 5
app.use((req, res) => {
    res.sendFile(
        path.join(__dirname, "public/build/index.html")
    );
});

const PORT = process.env.PORT || 5010;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
