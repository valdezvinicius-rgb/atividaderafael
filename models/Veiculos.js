const {sequelize} = require("../config/database");
const { DataTypes } = require("sequelize");

const Produto = sequelize.define('Produto',{

    Placa:{
        type: DataTypes.STRING,
        allowNull: false
    },
    Modelo:{
        type: DataTypes.STRING,
        allowNull: false
    },
    Ano:{
        type: DataTypes.INTEGER,
        validate:{
            min: 1901,
            max: 2187
        },
        allowNull: false
    },
    Cor:{
        type: DataTypes.STRING,
        allowNull: false
    },
    Preco:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    LinkImagem:{

    }
})
return Produto;