const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

const moviesRouter = require('./routes/movies');
app.use('/api/movies', moviesRouter);

app.listen(3000, () => {
    console.log('Server 3000 portunda işləyir');
});