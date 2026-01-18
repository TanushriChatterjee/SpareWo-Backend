const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    const Blog = sequelize.define('blog', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        blogImg: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "",
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue:""
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue:""
        },
    })
    return Blog;
}