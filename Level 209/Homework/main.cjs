
const express = require("express");

// Express არის Node.js-ის framework,
// რომელიც გვეხმარება სერვერის შექმნასა და API-ებთან მუშაობაში.

// Library (ბიბლიოთეკა) არის კოდი,
// რომელსაც ჩვენ ვიძახებთ და ვიყენებთ საჭიროებისამებრ.

// Framework (ფრეიმვორკი) გვაძლევს სტრუქტურას,
// რომლის მიხედვითაც ვაწყობთ ჩვენს პროგრამას.

const app = express();

app.use(express.json());

let posts = [
    { id: 1, title: "First post" },
    { id: 2, title: "Second post" }
];

// POST მეთოდი ახალი პოსტის დასამატებლად
app.post("/posts", (req, res) => {
    let newPost = {
        id: posts.length + 1,
        title: req.body.title
    };

    posts.push(newPost);

    res.send(posts);
});

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
