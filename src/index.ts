import express from 'express';
import { json } from 'body-parser';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('Enterprise Application API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
