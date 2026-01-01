const express = require("express"); 
const router = express.Router();
const Person = require("../models/Person");

// Enregistrer une fiche
router.post("/", async (req, res) => { 
    try {
        const person = new Person(req.body); 
        await person.save(); 
        res.status(201).json({ message: "Données enregistrées avec succès" }); 
    } catch (error) { 
        res.status(500).json({ error: error.message }); 
    }
}); 

// Récupérer toutes les fiches
router.get("/", async (req, res) => { 
    const persons = await Person.find();
    res.json(persons);
});

module.exports = router;
