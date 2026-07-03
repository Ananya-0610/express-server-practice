const mongoose = require('mongoose');
const app = require('./app');

const PORT = 5000;
const MONGO_URI = 'mongodb://ananya:ananya123456@ac-xc8awel-shard-00-00.baif9d2.mongodb.net:27017,ac-xc8awel-shard-00-01.baif9d2.mongodb.net:27017,ac-xc8awel-shard-00-02.baif9d2.mongodb.net:27017/devshop?ssl=true&replicaSet=atlas-anrjhh-shard-0&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error('MongoDB connection error:', err));