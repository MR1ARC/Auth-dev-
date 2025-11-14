import express from 'express';
import cors from 'cors';


const app = express();
const PORT = 3000;

app.use(cors({origin: '*'}));
app.use(express.json());

app.post('/', (req, res) => {
    console.log(req.body.username);
    console.log(req.body.password);
  
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});