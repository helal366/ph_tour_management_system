import dotenv from "dotenv";
dotenv.config();
interface EnvVariables{
    PORT: string,
    MONGODB_ALTAS_URI: string,
    NODE_ENV: "development" | "production"
}
const loadEnvVariables=():EnvVariables=> {
    const envVars:string[] = ["PORT", "MONGODB_ALTAS_URI", "NODE_ENV"];
    envVars.forEach(element=>{
        if(!process.env[element]){
            throw new Error(`Required environmental variable missing: ${element}`)
        }
    })
    return {
    PORT : process.env.PORT as string,
    MONGODB_ALTAS_URI : process.env.MONGODB_ALTAS_URI as string,
    NODE_ENV: process.env.NODE_ENV as "development" | "production"
}
}
export const envVars = loadEnvVariables()