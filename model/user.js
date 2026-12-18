import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    banner: { type: String, required: true },
    pfp: { type: String, required: true },
    at: { type: String, required: true },
    performances: [
        {
            circuit: {
                id: { type: String, required: true },
                name: { type: String, required: true },
                location: { type: String, required: true },
                country: { type: String, required: true },
                city: { type: String, required: true },
                preview: { type: String, required: true },
                outline: { type: String, required: true },
            },
            voitures: [
                {
                    voiture: {
                        id: { type: String, required: true },
                        name: { type: String, required: true },
                        brand: { type: String, required: true },
                        preview: { type: String, required: true },
                        overview: { type: String, required: false },
                        classCar: { type: String, required: false },
                    },
                    temps: [{ type: String, required: true }],
                    _id: false,
                },
            ],
            _id: false,
        },
    ],
    objectifs: [
        {
            id: { type: String, required: false },
            type: { type: String, enum: ["chrono", "tours", "voitures"], default: "chrono" },
            titre: { type: String, required: false },
            estPrioritaire: { type: Boolean, default: false },
            circuit: {
                id: { type: String, required: false },
                name: { type: String, required: false },
            },
            voiture: {
                id: { type: String, required: false },
                name: { type: String, required: false },
                preview: { type: String, required: false },
                overview: { type: String, required: false },
            },
            tempsCible: { type: String, required: false },
            tempsDepart: { type: String, required: false },
            valeurCible: { type: Number, required: false },
            categorieVoiture: { type: String, required: false },
            _id: false,
        },
    ],
});

export const UserModel = mongoose.model("User", UserSchema);