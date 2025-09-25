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
        callback(null, data)
    }, 1000)
}

app.get("/callback", (req, res) => {
    getData((err, data) => {
        if(err){
            return res.status(500).json({error: "Error fetching data"})
        }
        res.json({userData: data})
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
    .then((data) =>res.json({UserData: data}))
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
        res.json({userData: data})
    }catch(err){
        console.error(err)
        res.status(500).json({error: "Error fetching data"})
    }
})


//Use `fs.promises` to read a file asynchronously
const readFilePromise = require('fs').promises.readFile;

app.get("/file", (req, res) => {
    readFilePromise('text.txt', 'utf8')
        .then(data => res.json({File: data}))
        .catch((err) => {
            console.error('Error:', err)
            res.status(500).json({error: "Error fetching file"})
        })
})


//Helper function to simulate delay
function simulateDelay(ms){
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function login(){
    console.log("Logging in...")
    await simulateDelay(1000)
    return "User is now logged in"
}

async function fetchData(){
    console.log("Fetching data...")
    await simulateDelay(1000)
    return {id: 1, name: 'Jasmine'}
}

async function render(data) {
    console.log("Rendering data...")
    await simulateDelay(1000)
    return JSON.stringify(data)
}

app.get('/chain', async (req, res) => {
    try{
        const userLogin = await login()
        const data = await fetchData()
        const renderResult = await render(data)

        res.json({
            login: userLogin,
            fetchData: data,
            render: renderResult
        })
    }catch(err){
        console.error(err)
        res.status(500).json({error: err})
    }
})

app.listen(port, console.log("Server is running..."))