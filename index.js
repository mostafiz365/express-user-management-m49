const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Hello from users world!');
})

const users = [
    {
      "id": 1,
      "name": "Mostafiz Rahman",
      "email": "mostafiz@example.com",
      "role": "student",
      "enrolledCourses": [1, 2],
      "joinedAt": "2026-04-10"
    },
    {
      "id": 2,
      "name": "Rahim Uddin",
      "email": "rahim@example.com",
      "role": "student",
      "enrolledCourses": [3, 5],
      "joinedAt": "2026-04-11"
    },
    {
      "id": 3,
      "name": "Karim Hasan",
      "email": "karim@example.com",
      "role": "student",
      "enrolledCourses": [2, 4, 6],
      "joinedAt": "2026-04-12"
    },
    {
      "id": 4,
      "name": "Nusrat Jahan",
      "email": "nusrat@example.com",
      "role": "student",
      "enrolledCourses": [1, 7],
      "joinedAt": "2026-04-13"
    },
    {
      "id": 5,
      "name": "Sadia Akter",
      "email": "sadia@example.com",
      "role": "student",
      "enrolledCourses": [8, 9],
      "joinedAt": "2026-04-14"
    },
    {
      "id": 6,
      "name": "Hasan Mahmud",
      "email": "hasan@example.com",
      "role": "student",
      "enrolledCourses": [3, 10],
      "joinedAt": "2026-04-15"
    },
    {
      "id": 7,
      "name": "Tanvir Ahmed",
      "email": "tanvir@example.com",
      "role": "student",
      "enrolledCourses": [4, 5, 6],
      "joinedAt": "2026-04-16"
    },
    {
      "id": 8,
      "name": "Fahim Chowdhury",
      "email": "fahim@example.com",
      "role": "student",
      "enrolledCourses": [7, 8],
      "joinedAt": "2026-04-17"
    },
    {
      "id": 9,
      "name": "Mim Sultana",
      "email": "mim@example.com",
      "role": "student",
      "enrolledCourses": [9, 10],
      "joinedAt": "2026-04-18"
    }
  ]

app.get('/users', (req, res) =>{
    res.send(users);
})

app.post('/users', (req, res) => {
    console.log('data in the server',req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send({success: true, massage:'post method is working'})
})

app.get('/contact', (req, res) => {
    res.send('hello server from contact route here');
})

app.listen(port, () =>{
    console.log('server is running')
})