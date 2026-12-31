import mongoose from "mongoose";
const { Schema, model } = mongoose;

const roleSchema = new Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    heirarchy: { type: Number, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
}, { timestamps: true });

roleSchema.index({ name: 1 }, { unique: true });

const Role = model("Role", roleSchema);
export default Role;