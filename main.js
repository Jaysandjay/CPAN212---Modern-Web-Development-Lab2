const express = require('express')
const app = express()
const port = 3001

app.use(express.json())
app.use(express.urlencoded({extended: true}))

//Use `setTimeout()` to simulate an API call that returns user data
function getData(callback){
    console.log('SetTimeOut Fetching data...')
    setTimeout(()=>{
        const data = {
            id: 1,
            name: 'Jasmine'
        }
        //pass nothing for error, this would never error but passed it to show error logic
        callback(null, data)
    }, 1000)
}

app.get("/callback", (req, res) => {
    getData((err, data) => {
        if(err){
            return res.status(500).json({error: "Error fetching data"})
        }
        res.json({userData: data, function: 'Callback'})
    })
})

//Wrap the same logic in a Promise
function getDataPromise(){
    console.log('Using Promise Fetching data...')

    return new Promise((resolve, rej) =>{
        setTimeout(()=>{
        const data = {
            id: 1,
            name: 'Jasmine'
            }
            resolve(data)
        }, 2000)
    })
}

app.get('/promise', (req, res) => {
    getDataPromise()
    .then((data) =>res.json({UserData: data, function: 'Promise'}))
    .catch((err)=>{
        console.error(err)
        res.status(500).json({error: "Error fetching data"})
    })
})


//Rewrite it using `async/await`
async function getPromiseAsync(){
    return new Promise((resolve) => {
        setTimeout(() => {
            const data = { id: 1, name: "Jasmine" };
            resolve(data);
        }, 1000);
    });
}

app.get("/async", async (req, res) => {
    try{
        const data = await getPromiseAsync()
        res.json({userData: data, function: 'async'})
    }catch(err){
        console.error(err)
        res.status(500).json({error: "Error fetching data"})
    }
})


//Use `fs.promises` to read a file asynchronously
const readFilePromise = require('fs').promises.readFile;

app.get("/file", (req, res) => {
    readFilePromise('text.txt', 'utf8')
        .then(data => res.json({File: data, function: 'fs'}))
        .catch((err) => {
            console.error('Error:', err)
            res.status(500).json({error: "Error fetching file"})
        })
})


//Helper function to simulate delay
function simulateDelay(ms, timePassed, message){
    return new Promise(resolve => {
        setTimeout( () => {
            const newTime = timePassed + ms / 1000
            console.log(`(${newTime} sec) ${message}`)
            resolve(newTime)
        }, ms)
    })
}

app.get('/chain', async (req, res) => {
    simulateDelay(1000, 0, "Logging in...")
        .then(timePassed => simulateDelay(1000, timePassed, "Logged in"))
        .then(timePassed => simulateDelay(1000, timePassed, "Fetching Data..."))
        .then(timePassed => simulateDelay(1000, timePassed, "Data fetched"))
        .then(timePassed => simulateDelay(1000, timePassed, "Rendering Data..."))
        .then(timePassed => simulateDelay(1000, timePassed, "Data Rendered"))
        .then(() => {
            res.json({steps: [
                "Login complete",
                "Fetched user data",
                "Renderd UI"
            ], function: 'chain'})
        })
        .catch(err => {
            console.error(err)
            res.status(500).json({error: "Error chaining events"})
        })
        
})

app.listen(port, console.log("Server is running..."))