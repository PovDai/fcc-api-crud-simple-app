import express from 'express'
import mongoose from 'mongoose'
import Product from '../models/product.model.js';

const app = express()
const port = 3000


app.use(express.static('public'))
app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
  }
})

app.put('/api/product/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);

        if (!product) {
            return res.status(404).json({ message: "Product not found " });
        }
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find({})
        res.status(200).json(products)
        
    } catch {
    res.status(500).json({message:error.message})        
    }
})


app.get('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);

        res.status(200).json(product);
        
    } catch {
        res.status(500).json({message:error.message})
    }
})

app.get('/api/products/name/:name', async (req, res) => {
    try {
        const { name } = req.params;
        const product = await Product.findOne({ name });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/products/name/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const updatedProduct = await Product.findOneAndUpdate(
      { name },
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(updatedProduct);
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.get('*error', (req, res) => {
  res.send('Error page')
})



mongoose.connect("mongodb+srv://admin:apipassword@cluster0.k8zy0xv.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => {
        console.log('Connected! to the database');
        app.listen(port, () => {
            console.log(`Server is running on: http://localhost:${port}`)
        });
})
    .catch(() => {
        console.log('Connection failed to database');
    });

