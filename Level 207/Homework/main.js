
const axios = require("axios");

// 1. Get all users
axios.get("https://jsonplaceholder.typicode.com/users")
    .then(res => {
        console.log(res.data);

        // 2. First user's name
        console.log(res.data[0].name);
    });

// 3. Get one user by ID
axios.get("https://jsonplaceholder.typicode.com/users/1")
    .then(res => {
        console.log(res.data);
    });

// 4. Get all posts
axios.get("https://jsonplaceholder.typicode.com/posts")
    .then(res => {
        console.log(res.data);

        // 5. First 5 post titles
        res.data.slice(0, 5).forEach(post => {
            console.log(post.title);
        });
    });
