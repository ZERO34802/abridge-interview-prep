import mongoose from "mongoose";

const notesSchema = new mongoose.Schema({
    transcript : {
        type : String,
        required : true
    },
    subjective : {
        type : String,
        required : true
    },
    objective : {
        type : String,
        required : true
    },
    assessment : {
        type : String,
        required : true
    },
    plan : {
        type : String,
        required : true
    }
},
{
    timestamps : true
});

export const notesModel = mongoose.model("noteSummary",notesSchema)