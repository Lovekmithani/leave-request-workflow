import express, { Application } from 'express';
import leavesController from './controller/leaves.controller';
import cors from 'cors';

const app: Application = express();

app.use(cors({
  origin: '*'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/leave", leavesController);


app.listen(4000, () => {
    console.log('Server is running on port 4000');
});