import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
    patientName : {
        type : String,
        required : true
    },
    text : {
        type : String,
        required : true
    }
},{
    timestamps : true
});

export const notesModel = mongoose.model("notes",notesSchema);