const mongoose = require("mongoose")
const dns = require("dns")



async function connectToDB() {

    
    dns.setServers(["1.1.1.1", "8.8.8.8"])

    
    const opts = { serverSelectionTimeoutMS: 5000 }
    const atlasUri = process.env.MONGO_URI
    const localUri = process.env.LOCAL_MONGO_URI || 'mongodb://127.0.0.1:27017/smart_resume_maker'

    
    if (atlasUri) {
        try {
            await mongoose.connect(atlasUri, opts)
            console.log('Connected to Database (MONGO_URI)')
            return
        } catch (err) {
            console.error('\nMongoDB (MONGO_URI) connection error:')
            console.error(err)
            console.error('\nHint: verify your MONGO_URI, MongoDB Atlas IP whitelist, and network access.')
            console.error('Attempting to connect to local MongoDB...')
        }
    } else {
        console.warn('MONGO_URI not set. Attempting to connect to local MongoDB...')
    }

    try {
        await mongoose.connect(localUri, opts)
        console.log('Connected to local MongoDB')
    } catch (err) {
        console.error('\nLocal MongoDB connection error:')
        console.error(err)
        console.error('\nFailed to connect to any MongoDB instance. Set a valid MONGO_URI or start a local MongoDB server.')
        throw err
    }
}

module.exports = connectToDB