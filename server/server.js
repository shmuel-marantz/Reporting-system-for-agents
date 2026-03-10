import express from 'express'
import {router} from './routes/route.js'
const app = express()
app.use(express.json())

app.get('', (req, res) => {
    res.send('hello')
})

app.use('/api', router)

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})