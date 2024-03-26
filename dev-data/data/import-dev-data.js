// const app = require('./../../app.js');
// const fs = require('fs');
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const Tour = require('./../../model/tourModel');
// const Review = require('./../../model/reviewModel');
// const User = require('./../../model/userModel');

// dotenv.config({ path: './config.env' });

// const DB1 = process.env.DATABASE.replace(
//   '<password>',
//   process.env.DATABASE_PASSWORD,
// );
// const DB2 = process.env.DATABASE.replace('');

// mongoose
//   .connect(DB1, {
//     useNewUrlParser: true,
//     useCreateIndex: true,
//     useFindAndModify: false,
//   })
//   .then(() => {
//     console.log('DB1 connection successful!');
//   });

// const tours = JSON.parse(fs.readFileSync(`${__dirname}/tours.json`, 'utf-8'));
// const users = JSON.parse(fs.readFileSync(`${__dirname}/users.json`, 'utf-8'));
// const reviews = JSON.parse(
//   fs.readFileSync(`${__dirname}/reviews.json`, 'utf-8'),
// );
// const importData = async () => {
//   try {
//     await Tour.create(tours);
//     await User.create(users, { validateBeforeSave: false });
//     // await User.create(users);

//     await Review.create(reviews);
//     console.log('Data sucessfully loaded');
//   } catch (err) {
//     console.log(err);
//   }
//   process.exit();
// };

// const deleteData = async () => {
//   try {
//     await Tour.deleteMany();
//     await User.deleteMany();
//     await Review.deleteMany();
//     console.log('Data sucessfully deleted');
//   } catch (err) {
//     console.log(err);
//   }
//   process.exit();
// };

// console.log(process.argv);

// if (process.argv[2] === '--import') {
//   importData();
// } else if (process.argv[2] === '--delete') {
//   deleteData();
// }

// const port = process.env.PORT || 8000;
// app.listen(port, () => {
//   console.log(`App runing on port ${port}...`);
// });
