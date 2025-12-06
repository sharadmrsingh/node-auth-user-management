const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../db/sequelize');
const bcrypt = require('bcrypt');


class User extends Model {
    async checkPassword(password) {
        return bcrypt.compare(password, this.passwordHash);
    }
}


User.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
    },
    passwordHash: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user'
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    resetToken: { type: DataTypes.STRING },
    resetTokenExpiresAt: { type: DataTypes.DATE }
}, {
    sequelize,
    tableName: 'users',
    hooks: {
        beforeCreate: async (user) => {
            if (user.passwordHash && user.passwordHash.length < 60) {
                const hash = await bcrypt.hash(user.passwordHash, 12);
                user.passwordHash = hash;
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed('passwordHash') && user.passwordHash.length < 60) {
                user.passwordHash = await bcrypt.hash(user.passwordHash, 12);
            }
        }
    }
});


module.exports = User;