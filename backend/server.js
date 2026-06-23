import cors from "cors";
import express from "express";
import Potion from "./models/potion.js";
import sequelize from "./database.js";


const app = express();
const porta = 3000;

app.use(express.json());
app.use(cors());

await sequelize.sync({ force: true});
await Potion.bulkCreate([
    {
        name: "Poção Blue Sky", 
        descript: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
        img: "https://i.ibb.co/ZzS7xb2/rsz-sky.png",
        price: 300
    },

    {
        name: "Poção Perfume Misterioso",
        descript: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
        img: "https://i.ibb.co/pyhZJXf/rsz-lilas.png",
        price: 200
    },

    {
        name: "Poção de Pinus",
        descript: "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
        img: "https://i.ibb.co/DkzdL1q/rsz-pinus.png",
        price: 3000
    },

    {
        name: "Poção da Beleza Eterna",
        descript: "Veneno que mata rápido",
        img: "https://i.ibb.co/9p872NK/rsz-1beleza.png",
        price: 100
    },

    {
        name: "Poção do Arco Íro",
        descript: "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias",
        img: "https://i.ibb.co/PrC09MP/rsz-2unicornio.png",
        price: 120
    },

    {
        name: "Poção das Verdades Secretas",
        descript: "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
        img: "https://i.ibb.co/s9Lyvj8/rsz-verdades.png",
        price: 150
    }
]);

app.get("/potions", async (req, res) => {
    const potions = await Potion.findAll();
    res.json(potions);
});

app.get("/potions/:id", async (req, res) => {
    const potion = await Potion.findByPk(req.params.id);

    if (!potion) {
        return res.status(404).json({
            erro: "Poção não encontrada"
        });
    }

    res.json(potion);
});

app.post("/potions", async (req, res) => {

    try {    
        const {name, descript, img, price} = req.body;
        const potion = await Potion.create({name, descript, img, price});

        res.status(201).json(potion);
    }
    catch(err) {
        res.status(400).json({
            erro: err.message
        });
    }
});

app.delete("/potions/:id", async (req, res) => {

    const potion = await Potion.findByPk(req.params.id);

    if (!potion) {
        return res.status(404).json({
            erro: "Poção não encontrada"
        });
    }

    await potion.destroy();

    res.sendStatus(204);
});

app.listen(porta, () => {
    console.log('WS rodando na porta: ' + porta);
});