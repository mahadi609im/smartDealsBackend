const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
  res.send('Bismillah');
});

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.4k43auc.mongodb.net/?appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const productsDb = client.db('productsDb');
    const productsCollection = productsDb.collection('products');
    const bidsCollection = productsDb.collection('bids');
    const usersCollection = productsDb.collection('users');

    //------ products ------
    app.get('/products', async (req, res) => {
      // const projectFields = { title: 1, price_min: 1, price_max: 1, image: 1 };
      // const cursor = productsCollection
      //   .find({})
      //   .sort({ price_min: -1 })
      //   .limit(3)
      //   .skip(2)
      //   .project(projectFields);

      const email = req.query.email;
      const query = {};
      if (email) {
        query.email = email;
      }

      const cursor = productsCollection.find(query);
      const allValues = await cursor.toArray();
      res.send(allValues);
    });

    app.get('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const productDetails = await productsCollection.findOne(query);
      res.send(productDetails);
    });

    app.post('/products', async (req, res) => {
      const products = req.body;
      const result = await productsCollection.insertOne(products);
      res.send(result);
    });

    app.delete('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });

    app.patch('/products/:id', async (req, res) => {
      const id = req.params.id;
      const products = req.body;
      const query = { _id: new ObjectId(id) };
      const update = { $set: { name: products.name, price: products.price } };
      const options = {};
      const result = await productsCollection.updateOne(query, update, options);
      res.send(result);
    });

    //------ Bids ------
    app.get('/bids', async (req, res) => {
      const email = req.query.email;
      const query = {};
      if (email) {
        query.buyer_email = email;
      }

      const cursor = bidsCollection.find(query);
      const allValues = await cursor.toArray();
      res.send(allValues);
    });

    app.get('/bids/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: id };
      const bidsDisplay = await bidsCollection.findOne(query);
      res.send(bidsDisplay);
    });

    app.post('/bids', async (req, res) => {
      const bids = req.body;
      const result = await bidsCollection.insertOne(bids);
      res.send(result);
    });

    app.get('/products/bids/:productId', async (req, res) => {
      const productId = req.params.productId;
      const query = { product: productId };
      const cursor = bidsCollection.find(query).sort({ bid_price: -1 });
      const allValues = await cursor.toArray();
      res.send(allValues);
    });

    app.delete('/bids/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await bidsCollection.deleteOne(query);
      res.send(result);
    });

    app.patch('/bids/:id', async (req, res) => {
      const id = req.params.id;
      const bids = req.body;

      const query = { _id: id };
      const update = { $set: { buyer_name: bids.buyer_name } };
      const options = {};
      const result = await bidsCollection.updateOne(query, update, options);
      res.send(result);
    });

    //------ Users ------
    app.post('/users', async (req, res) => {
      const users = req.body;

      const email = req.body.email;
      const query = { email: email };
      const existUser = await usersCollection.findOne(query);

      if (existUser) {
        res.send({ message: 'Already exist this user' });
      } else {
        const result = await usersCollection.insertOne(users);
        res.send(result);
      }
    });

    //------ Latest products ------
    app.get('/latestProduct', async (req, res) => {
      const cursor = productsCollection
        .find()
        .sort({ created_at: -1 })
        .limit(6);
      const allValues = await cursor.toArray();
      res.send(allValues);
    });

    await client.db('admin').command({ ping: 1 });
    console.log(
      'Pinged your deployment. You successfully connected to MongoDB!'
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log('server runnging on port', port);
});
