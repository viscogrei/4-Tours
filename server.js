const mongoose = require('mongoose');
const dotenv = require('dotenv');

process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});
// console.log(x);

dotenv.config({ path: './config.env' });
const app = require('./app.js');

const DB1 = process.env.DATABASE.replace(
  '<password>',
  process.env.DATABASE_PASSWORD,
);
const DB2 = process.env.DATABASE.replace('');

mongoose
  .connect(DB1, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('DB1 connection successful!');
  });

// const testTour = new Tour({
//   name: 'The frost',
//   rating: 4.9,
//   price: '500',
// });

// console.log(process.env);

// testTour
//   .save()
//   .then((doc) => {
//     console.log(doc);
//   })
//   .catch((err) => {
//     console.log('ERROR:', err);
//   });

// console.log(process.env);
// SET NODE_ENV=production& node server.js

const port = process.env.PORT || 8000;
const server = app.listen(port, () => {
  console.log(`App runing on port ${port}...`);
});

process.on('unhandledRejection', (err) => {
  console.log(err.name, err.message);
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  server.close(() => {
    process.exit(1);
  });
});
