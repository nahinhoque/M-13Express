//1. Express Application Setup
import express from 'express';
const app = express();

const Port = 5000;

app.use(express.json());

//** Root route (/)*/ 
app.get('/', (req, res) => {
    res.send('Server Running Successfully');
});


//2. Express Routing & Responses
app.get('/welcome', (req, res) => {
    res.send('Welcome to Express Learning');
});


//** JSON Response*/
app.get('/student', (req, res) => {
    res.json({
        "name": "John",
        "course": "MERN Stack",
        "batch": 15
    });
});


//3. Working With Request GET Request With URL Query
app.get('/search', (req, res) => {
    // Assign req.query to the queryData variable
    const queryData = req.query;
    res.json(queryData);
    console.log(queryData);

});


//4. POST Request Handling Simple POST Request
app.post('/register', (req, res) => {

    console.log(req.body);

    const { name, email } = req.body;

    // Return the submitted data back as a JSON response
    res.status(201).json({
        status: true,
        msg: 'User Created',
        data: req.body,
    });
});

//** POST Request With URL Query*/
app.post('/product', (req, res) => {

    const { id } = req.query;

    // Return the query parameters as a JSON 
    res.json({
        id: id
    });
});


//** POST Request With Header Properties*/
app.post('/login', (req, res) => {
    // Read custom keys from the request headers 
    const username = req.headers['username'];
    const password = req.headers['password'];

    res.json({ username, password });
});


app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});