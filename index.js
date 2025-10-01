import express from 'express';

const app = express();

const port = 8080;

app.use(express.json());

let bobaData = [];
let nextId = 1;

app.post('/bobas',(req,res) => {
    const { name, price } = req.body;
    const newBoba = {
        id: nextId++,
        name,
        price
    }
    bobaData.push(newBoba);
    res.status(201).send(newBoba);
})

app.get('/bobas',(req,res) => {
    res.status(200).send(bobaData);
})

app.get('/bobas/:id',(req,res) => {
    const foundBoba = bobaData.find(t => t.id === parseInt(req.params.id));
    if(!foundBoba){
        return res.status (404).send('Boba not Found');
    }

    return res.status(200).send(foundBoba);
})

app.put('/bobas/:id',(req,res) => {
    const foundBoba = bobaData.find(t => t.id === parseInt(req.params.id));
    if(!foundBoba){
        return res.status(404).send('Boba not Found');
    }

    const { name, price } = req.body;
    foundBoba.name = name;
    foundBoba.price = price;

    return res.status(200).send(foundBoba);
})

app.delete('/bobas/:id',(req,res) => {
    const foundBoba = bobaData.find(t => t.id === parseInt(req.params.id));
    
    if(!foundBoba){
        return res.send(404).send('Boba not Found');
    }

    bobaData =  bobaData.filter(t => t != foundBoba);
    res.status(200).send('Boba deleted Successfully');
})



app.listen(port,() => {
    console.log('Server is Listening at ' + port);
})

