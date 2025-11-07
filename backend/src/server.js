// ✅ server.js
const path = require('path')
const dotenv = require('dotenv')

// ✅ Force dotenv to load from the backend root
dotenv.config({ path: path.resolve(__dirname, '../.env') })

const app = require('./app')
const { connectDB } = require('./config')

const PORT = process.env.PORT || 4000

connectDB()

app.listen(PORT, () => {
  console.log(`🚀 HTTP Server running on port ${PORT}`)
})
