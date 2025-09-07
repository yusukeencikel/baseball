import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Baseball Stats API is running!' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
