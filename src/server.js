require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./db');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`API đang chạy tại cổng ${PORT}`));

connectDB(process.env.MONGODB_URI).catch((err) => {
  console.error('Không kết nối được cơ sở dữ liệu:', err.message);
});