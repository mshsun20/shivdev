import mongoose from "mongoose";
const { Schema, model } = mongoose;

const accountSchema = new Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, trim: true },
    passwordBackup: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    role: { type: String, enum: ['Administrator', 'Editor', 'Viewer'], default: 'Viewer' },
    status: { type: String, enum: ['Active', 'Inactive', 'Pending'], default: 'Pending' },
    joined: { type: Date, default: Date.now }
}, { timestamps: true });

accountSchema.index({ username: 1, email: 1 }, { unique: true });
accountSchema.index({ role: 1 });
accountSchema.index({ status: 1 });
accountSchema.index({ joined: 1 });

const Account = model("Account", accountSchema);
export default Account;