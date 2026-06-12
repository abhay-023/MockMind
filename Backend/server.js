require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

async function start() {
    try {
        await connectToDB()
        const port = process.env.PORT || 3000
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        })
    } catch (err) {
        console.error('Failed to start server due to database connection error.')
        process.exit(1)
    }
}

start()