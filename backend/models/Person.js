const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true
    },

    prenom: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },

    telephone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    profession: { 
        type: String,
        required: true
    }
}); 

module.exports = mongoose.model("Person", personSchema);
