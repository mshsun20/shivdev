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
const read = async (req, res) => {}
const readById = async (req, res) => {}
const readByUniqueField = async (req, res) => {}
const update = async (req, res) => {}
const remove = async (req, res) => {}

const AccountController = {
    create,
    read,
    readById,
    readByUniqueField,
    update,
    remove
};

export default AccountController;