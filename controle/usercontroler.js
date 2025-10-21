const UserInfo = require("../module/Userinfo")

const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const newUser = new UserInfo({
            name, email, password
        })
        await newUser.save()
        res.status(201).json({ message: "User created successfully", user: newUser })
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await UserInfo.find(); // ✅ just call find()
        res.status(200).json(users); // ✅ correct response method
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        }); // ✅ use correct variable name
    }
};


module.exports = { createUser, getUsers }