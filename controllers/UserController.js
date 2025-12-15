const { where, fn } = require('sequelize');
const { User } = require('../models/index.js');



const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            include: [
                { model: Order, as: 'orders' }
            ]
        });
        res.status(200).json({ 'data': users });
    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
}


const getIndividualUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        res.status(200).json({ 'data': user });
    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
}



const createUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;

        const ex_user = await User.findOne({ where: where(fn('LOWER', col('email')), email.toLowerCase()) });

        if (ex_user) {
            return res.status(400).json({ 'message': `Email ${email} already exist !!!!` });
        }

        const user = await User.create({ name, email, age });
        res.status(200).json({ 'message': 'User created successfully', 'data': user });

    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
}



const updateUser = async (req, res) => {
    try {
        const { id, name, email, age } = req.body;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(400).json({ 'message': 'User does not exist !!!!' });
        }

        const ex_user = await User.findOne({
            where: {
                [Op.and]: [
                    where(fn('LOWER', col('email')), email.toLowerCase()),
                    {
                        id: {
                            [Op.ne]: id
                        }
                    }
                ]
            }
        });

        if (ex_user) {
            return res.status(400).json({ 'message': `Email ${email} already exist !!!!` });
        }

        await user.update({ name, email, age }, { where: { id } });
        res.status(200).json({ 'message': 'User updated successfully', 'data': user });

    } catch (error) {
        res.status(500).json({ 'error': error.message });
    }
}




module.exports = {
    getAllUsers,
    getIndividualUser,
    createUser,
    updateUser
}