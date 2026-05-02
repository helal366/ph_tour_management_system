import  express, { type Request, type Response }  from 'express';
// import cors from "cors"
export const app = express();

app.use(express.json())
app.get('/', (req:Request,res:Response)=>{
  res.status(200).json("Welcome to PH Tour Management System")
})