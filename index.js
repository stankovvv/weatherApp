import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = 3000;

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.error("Error: API_KEY is not defined in the environment variables.");
  process.exit(1);
}

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=Helsinki&appid=${API_KEY}&units=metric`);
console.log(response.data);




app.get("/", (req, res) => {
  res.render("index.ejs", { weather: null, error: null });
});

app.post("/", (req, res) => {
  const city = req.body.city;
  axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then(response => {
      res.render("index.ejs", { weather: response.data, error: null });
    })
    .catch(error => {
      res.render("index.ejs", { weather: null, error: "City not found. Please try again." });
    });
    
  
});
app.listen(port, () => {
  console.log(`app running on http://localhost:${port}`);
});
