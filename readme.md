### git init
create .gitignore add node_modules into it.
###  git checkout -b development
### git add .
### git commit -m"git initialized"
###  git checkout -b 'project-setup'
### npm init -y
###  npm i -D typescript
### tsc --init
go to tsconfig.json. uncomment rootDir and set "rootDir": "./src", then outDir and set "outDir": "./dist",
### npm i express mongoose jsonwebtoken zod dotenv cors
### npm i ts-node-dev
### npm install -D tsx
### npm i -D @types/express @types/cors @types/node @types/dotenv @types/jsonwebtoken
create .env and add it to .gitignore file.
go to src folder. create server.ts file, app.ts file and app folder
at package.json add this:
"dev": "tsx watch src/server.ts" into script 
and
below "name" and "version", add: "type":"module",
### git add .
### git commit -m"dependencies installed."
go to src folder. then go to app folder. then create three folders named: interfaces, models and controllers
or
go to src folder. then go to app folder. then create modules folder. then into modules folder, create necessary folders(tour, users for this project). each folder will contain three files. 1.model.ts 2. controllers.ts 3.interfaces.ts 
### nvm use 24.15.0
### rm -rf node_modules package-lock.json
### npm install

** eslint installation and configuration
###  npm install --save-dev eslint @eslint/js typescript typescript-eslint
create a eslint.config.mjs file add the following code:
```
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  js.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  {
    rules: {
        "no-console": "warn"
    }
  }
);
```
search error using eslint by the following command:
```
npx eslint ./src
```
*** another way to search error by using eslint: 
go to package.json file and add the following into the script:
"lint": "npx eslint ./src"
*** now, npm run lint will work the same. 


<!-- unhandled rejection error -->
<!-- uncaught rejection error -->
<!-- signal termination or sigterm -->