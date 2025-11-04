const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express')
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000

// middleware
app.use(cors())
app.use(express.json())

const uri = "mongodb+srv://simpleDBUser:kHTGxYO3n9W0xkRf@cluster0.ybmclvy.mongodb.net/?appName=Cluster0";

// user
// simpleDBUser
// kHTGxYO3n9W0xkRf

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

app.get('/', (req, res) => {
    res.send('crud server running')
})

async function run() {
    try {
        await client.connect()

        const usersDB = client.db('usersDB')
        const usersCollection = usersDB.collection('users')

        app.get('/user', async (req, res) => {
            const cursor = usersCollection.find()
            const result = await cursor.toArray()
            res.send(result)
        })

        app.get('/user/:id', async (req, res) => {
            const id = req.params.id
            console.log('need user id: ', id)
            const query = { _id: new ObjectId(id) }
            const result = await usersCollection.findOne(query)
            res.send(result)
        })

        app.patch('/user/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const updatedUser = req.body
            const update = {
                $set : {
                    name : updatedUser.name,
                    email : updatedUser.email
                }
            }
            const options = {}
            const result = await usersCollection.updateOne(query, update, options)
            res.send(result)
        })

        app.post('/user', async (req, res) => {
            const newUser = req.body
            const result = await usersCollection.insertOne(newUser)
            res.send(result)
        })

        app.delete('/user/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await usersCollection.deleteOne(query)
            res.send(result)
        })

        await client.db('admin').command({ ping: 1 })
        console.log('pinged successfully')
    }
    finally {

    }
}

run().catch(console.dir)

app.listen(port, () => {
    console.log(`app running at port ${port}`)
})


// console.log('hitting users post api')
//             const newUser = req.body
//             const result = await usersCollection.insertOne(newUser)
//             console.log(newUser)
//             res.send(result)