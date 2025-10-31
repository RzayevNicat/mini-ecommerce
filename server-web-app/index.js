const express = require('express');
const cors = require("cors");
const routes = require('./routes/index');
const path = require("path");
const bodyParser = require("body-parser");
const app = express();

app.use(express.static("public"))
app.use(express.static("node_modules"))

app.use(cors());

// app.set("view engine", "ejs")
// // app.get('/', (req, res) => {
// //     res.send('<h1>My Data</h1>');
// // });
// app.use('/products/:id', async (req, res) => {
//     const [product, ] = await products_db.execute("select * from products where id=?",[req.params.id])
//     res.render("product-details", product[0])
// });
// app.use('/products', (req, res) => {
//     res.render("products", {
//         list: data
//     })
// });
// app.use('/', (req, res) => {
//     res.render("home", { list: data })
// });

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.get('/',(req,res)=>{
    res.send('<h1>Home</h1>')
})
app.use('/', routes);


app.listen(3000, () => {
    console.log('Data Listening');
});

