const express = require('express')

const app = express()

app.get('/users', (req, res) => {
    console.log('Anyone is calling our api of users');

    res.send([
        {
            userName : 'Talha Mohsin',
            designation : 'Web developer',
            Education : 'Undergraduate Software Engineering Program',
            age : 20
        },
        {
            userName : 'Soaib Jani',
            designation : 'Mern Stack Learner',
            Education : 'Graduate',
            age : 27
        },
        {
            userName : 'Ahmed Mosin',
            designation : 'Mern Stack Learner',
            Education : 'Grade 9',
            age : 14
        }
    ])
})

// 🔎 What is process.env.PORT in Node.js:

// process = global object
// env = environment variables
// PORT = value given by hosting platform

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
})