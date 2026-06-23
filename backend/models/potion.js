import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Potion = sequelize.define("Potion", {
    name: { 
        type: DataTypes.STRING,
        allowNull: false
    },
    descript: { 
        type: DataTypes.TEXT,
        allowNull: true
    },
    img: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    } 
});

export default Potion;