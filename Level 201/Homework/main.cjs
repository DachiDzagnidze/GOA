
// Level 201 - Query Parameters

// 1) Query Parameters
// გამოიყენება მონაცემების გასაფილტრად, მოსაძებნად ან დასალაგებლად.

// 2) products - electronics
// https://api.com/products?category=electronics

// 3) users - age 18
// https://api.com/users?age=18

// 4) posts - userId 5
// https://api.com/posts?userId=5

// 5) products - clothes and nike
// https://api.com/products?category=clothes&brand=nike

// 6) completed tasks
fetch("https://api.com/tasks?completed=true")
  .then(res => res.json())
  .then(data => console.log(data));

// 7) user with id 3
fetch("https://api.com/users?id=3")
  .then(res => res.json())
  .then(data => console.log(data));

// 8) Path Parameter vs Query Parameter
// Path Parameter: /users/3
// Query Parameter: /users?id=3
// Path - კონკრეტული რესურსის მისამართი.
// Query - მონაცემების გაფილტვრა.

// 9) search, sort and order
// https://api.com/products?search=laptop&sort=price&order=asc

// 10) Games API
// https://api.com/games
// genre=action
// platform=pc
// rating=9
// price=20
// year=2025

// Example:
fetch("https://api.com/games?genre=action&platform=pc&rating=9&price=20&year=2025")
  .then(res => res.json())
  .then(data => console.log(data));
