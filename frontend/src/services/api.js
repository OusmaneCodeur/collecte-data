import axios from "axios";

const API = axios.create({ 
    baseURL: "http://localhost:5011/api/persons" 
});

//  ENVOI DES DONNÉES
export const sendCollecteData = (data) => { 
    return API.post("/", data);
};
