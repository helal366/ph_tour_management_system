/* eslint-disable no-console */
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { Server } from "http";
import { app } from "./app.js";
import { envVars } from "./configs/env.js";

let server: Server ;
// let age;

const startServer = async () => {
  try {
    await mongoose.connect(envVars.MONGODB_ALTAS_URI);
    console.log("connected to mongoose");
    server=app.listen(5000, () => {
      console.log("Server is listening 5000");
    });
  } catch (error) {
    console.log(error)
  }
};
startServer();

process.on("SIGTERM", ()=>{
  console.log("SIGTERM signal received...");
  console.log("Server is shutting down...");
  if(server){
    server.close(()=>{
      process.exit(1);
    });
    process.exit(1);
  }
});
process.on("SIGINT", ()=>{
  console.log("SIGINT signal received...");
  console.log("Server is shutting down...");
  if(server){
    server.close(()=>{
      process.exit(1);
    });
    process.exit(1);
  }
});
process.on("unhandledRejection", (err)=>{
  console.log("Unhandled rejection detected...");
  console.log("Server is shutting down...");
  console.log(err)
  if(server){
    server.close(()=>{
      process.exit(1);
    });
    process.exit(1);
  }
});
process.on("uncaughtExceptionMonitor", (err)=>{
  console.log("Uncaught exception detected...");
  console.log("Server is shutting down...");
  console.log(err)
  if(server){
    server.close(()=>{
      process.exit(1);
    });
    process.exit(1);
  }
});
// throw new Error("I forgot to handle this local error")