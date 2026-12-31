import Role from "../../models/masters/role.model.js";

// handler functions
const create = async (req, res) => {
    try {
        const payload = req.body;
        const existingRole = await Role.findOne({ name: payload.name });
        if (existingRole) {
            return res.status(409).json({ message: "Role already exists" });
        }
        const role = await Role.create(payload);
        return res.status(201).json({ message: "Role created successfully", data: role });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const read = async (req, res) => {
    try {
        const roles = await Role.find().sort({ heirarchy: 1 }).lean();
        return res.status(200).json({ message: "All Role details retrieved successfully", data: roles });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const readById = async (req, res) => {
    try {
        const id = req.params.id;
        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        return res.status(200).json({ message: "Role details retrieved successfully", data: role });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const readByUniqueField = async (req, res) => {
    try {
        const uniqueField = req.params.field;
        const role = await Role.findOne({ name: uniqueField });
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        return res.status(200).json({ message: "Role details retrieved successfully", data: role });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const payload = req.body;
        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        const updatedRole = await Role.findByIdAndUpdate(id, payload, { new: true });
        return res.status(200).json({ message: "Role updated successfully", data: updatedRole });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}
const remove = async (req, res) => {
    try {
        const id = req.params.id;
        const role = await Role.findById(id);
        if (!role) {
            return res.status(404).json({ message: "Role not found" });
        }
        await Role.findByIdAndDelete(id);
        return res.status(200).json({ message: "Role deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

const roleController = {
    create,
    read,
    readById,
    readByUniqueField,
    update,
    remove
};

export default roleController;