const express = require('express');
const cors = require('cors');
const sql = require('mysql2');

const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: '',
    port: 3306 || 3307
});

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
