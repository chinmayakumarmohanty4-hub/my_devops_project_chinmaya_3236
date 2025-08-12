const express = require("express");
const app = express();
const port = 8080;
const ejsMate = require("ejs-mate");
const path = require("path");
const mysql = require("mysql2");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.engine("ejs",ejsMate);
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'publics')));
let connection = mysql.createConnection({
     host: 'localhost',
     user:'root',
     database:'Online_Course',
     password: 'Chini@1234',
});

app.get("/entry",(req,res)=>{
    res.render("index.ejs");
});
app.get("/about",(req,res)=>{
    res.render("about.ejs");
});
app.get("/course",(req,res)=>{
    res.render("course.ejs");
})
app.get("/course/:id/:title",(req,res)=>{
    let obj = req.params;
    res.render("register.ejs",{obj});
})

app.post("/register",(req,res)=>{
    let fname = req.body.fname;
    let lname = req.body.lname;
    let email = req.body.email;
    let mobile = req.body.mobile;
    let gender = req.body.gender;
    let courseid = req.body.Courseid;
    let title = req.body.Coursetitle;
    let query = `INSERT INTO Register_User(fname, lname, email, mobile, gender, Courseid, Coursetitle) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    let data = [fname, lname, email, mobile, gender, courseid, title];
    connection.query(query,data,(err,result)=>{
         if (err) {
            console.error("Error during registration:", err);
            return res.status(500).send("Error registering user.");
        }

        console.log("Successfully registered:", result);
        res.redirect("/entry");
    });
})
app.listen(port,()=>{
    console.log(`Server running at ${port}`);
})
