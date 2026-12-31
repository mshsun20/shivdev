import Account from "../models/account.model.js";
import { hashPassword } from "../services/passwordHash.service.js";


// handler functions
const create = async (req, res) => {
    try {
        const payload = req.body;
        const existingAccount = await Account.findOne({ username: payload.username });
        if (existingAccount) {
            return res.status(409).json({ message: "Account already exists" });
        }

        const newAccount = new Account(payload);
        newAccount.passwordBackup = newAccount.password;
        newAccount.password = await hashPassword(newAccount.password);
        await newAccount.save();

        return res.status(201).json({ message: "Account created successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const read = async (req, res) => {
    try {
        const accounts = await Account.find().populate("role").sort({ joined: -1 }).lean();
        return res.status(200).json({ message: "All Account details retrieved successfully", data: accounts });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const readById = async (req, res) => {
    try {
        const id = req.params.id;
        const account = await Account.findById(id).populate("role");
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }
        
        return res.status(200).json({ message: "Account details retrieved successfully", data: account });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const readByUniqueField = async (req, res) => {
    try {
        const uniqueField = req.params.field;
        const account = await Account.findOne({ username: uniqueField }).populate("role");
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        return res.status(200).json({ message: "Account details retrieved successfully", data: account });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const payload = req.body;
        const account = await Account.findById(id);
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        const updatedAccount = await Account.findByIdAndUpdate(id, payload, { returnDocument: "after" }).populate("role");
        return res.status(200).json({ message: "Account updated successfully", data: updatedAccount });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const remove = async (req, res) => {
    try {
        const id = req.params.id;
        const account = await Account.findById(id);
        if (!account) {
            return res.status(404).json({ message: "Account not found" });
        }

        const deletedAccount = await Account.findByIdAndDelete(id);
        return res.status(200).json({ message: "Account deleted successfully", data: deletedAccount });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

const AccountController = {
    create,
    read,
    readById,
    readByUniqueField,
    update,
    remove
};

export default AccountController;