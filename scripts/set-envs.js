const { writeFileSync, mkdirSync } = require('fs');

require('dotenv').config();

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';

const apiUrl = process.env.API_URL;

if (!apiUrl) {
  throw new Error('API_URL is not defined in .env file');
}

const envConfigFile = `export const environment = {
   production: false,
   apiUrl: '${apiUrl}'
};
`;

mkdirSync('./src/environments', { recursive: true });
writeFileSync(targetPath, envConfigFile);
writeFileSync(targetPathDev, envConfigFile);
