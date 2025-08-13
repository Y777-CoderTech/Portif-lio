const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post('/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    console.log('Mensagem recebida:');
    console.log(`Nome: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Assunto: ${subject}`);
    console.log(`Mensagem: ${message}`);
    res.send('Mensagem enviada com sucesso!');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});