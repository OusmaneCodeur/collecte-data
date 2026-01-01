import { useState } from "react";
import { sendCollecteData } from "../services/api";

const CollecteForm = () => {
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        profession: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await sendCollecteData(formData);
            alert("Données envoyées avec succès");

            setFormData({
                nom: "",
                prenom: "",
                email: "",
                telephone: "",
                profession: "",
            });
        } catch (error) {
            alert("Erreur lors de l'envoi");
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Fiche de collecte d'informations</h2>

            <form onSubmit={handleSubmit}>
                <input name="nom" placeholder="Nom" value={formData.nom} onChange={handleChange} required /><br /><br />
                <input name="prenom" placeholder="Prénom" value={formData.prenom} onChange={handleChange} required /><br /><br />
                <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required /><br /><br />
                <input name="telephone" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} required /><br /><br />
                <input name="profession" placeholder="Profession" value={formData.profession} onChange={handleChange} required /><br /><br />

                <button type="submit">Envoyer</button>
            </form>
        </div>
    );
};

export default CollecteForm;
