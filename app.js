import express from 'express';

const PORT = 3000;
const app = express();

app
.get('/', (request, response) => {
    response.send('witaj na stronie /')
})
.listen(PORT, () => {
    console.log('dziala pod adresem http://localhost:' + PORT + '/');
})