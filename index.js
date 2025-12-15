require('dotenv').config();
const express = require('express');
const app = express();
const PORT = 3000;
const { sequelize } = require('./models/index.js')

app.use(express.json());


sequelize.sync()
    .then(() => console.log("DB SYNCED !!!!"))
    .catch((err) => console.log("DB SYNC FAILED !!!!", err))


app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));



