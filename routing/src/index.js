import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// fix __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// const staticPath = path.join(__dirname, '../views')

app.set('views', path.join(__dirname, '../views'));
// serve static files
// app.use(express.static(staticPath));

app.set("view engine", "hbs");

app.get("", (req, res) => {
    res.render("index")
});

app.get('/', (req, res) => {
    res.send("Welcome to homepage");
});

// fix port
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`Server at http://localhost:${port}`);
});