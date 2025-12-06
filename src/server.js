require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./db/sequelize');
const authRoutes = require('./routes/auth');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get('/', (req, res) => res.json({ ok: true, env: process.env.NODE_ENV || 'dev' }));


const port = process.env.PORT || 4000;


async function start() {
    try {
        await sequelize.authenticate();
        console.log('DB connection OK');
        await sequelize.sync(); // in prod use migrations
        app.listen(port, () => console.log(`Server listening on ${port}`));
    } catch (err) {
        console.error('Failed to start', err);
        process.exit(1);
    }
}


start();