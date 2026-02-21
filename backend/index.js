const express = require("express");
const cors = require("cors");
const db = require('./db');
const app = express();
const fs = require("fs");
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");
const multer = require("multer");
require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let saltround = 5;
let scretkey = "wertyuiuytrertyuiuytroiuytr";
app.use(cors());
app.use("/imges", express.static(path.join(__dirname, "imges")));
function Tokenvarify(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "unauthorization" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, scretkey);
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "user not login" });
  }
}

// ================= ROLE VERIFY =================
let Rolevarify = (currentrole) => async (req, res, next) => {
  if (!currentrole.includes(req.user.role)) {
    return res.status(400).json({ message: "mayrole not matching" });
  }
  next();
};


const jsonParser = express.json({ limit: "10mb" });
const urlParser = express.urlencoded({ extended: true });


const userdata = {};

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: { rejectUnauthorized: false }
});

const generateOtp = () => Math.floor(100000 + Math.random() * 900000);

const sendOtpEmail = async (to, otp) => {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It is valid for 2 minutes.`
  });
};

let tokengenrate = (userid, role) =>
  jwt.sign({ userid, role }, scretkey, { expiresIn: "1h" });


app.post("/Signin", jsonParser, urlParser, (req, res) => {
  let { name, email, password, city, gender } = req.body;

  let sql = `select * from signin where email=?`;
  db.query(sql, [email], async (error, result) => {
    if (result.length > 0)
      return res.status(200).json({ message: "USER ALREADY EXIST" });

    let otp = generateOtp();
    userdata[email] = {
      otp,
      expiresAT: Date.now() + 2 * 60 * 1000,
      userInfo: { name, email, password, city, gender }
    };
    await sendOtpEmail(email, otp);
    console.log("otp",otp)
    res.status(201).json({ message: "OTP SENT", otp });
  });
});


app.post("/verifiction", jsonParser, urlParser, (req, res) => {
  let { userotp, useremail } = req.body;
  let user = userdata[useremail];
  if (!user) return res.status(400).json({ message: "Invalid Request" });

  if (user.otp != userotp)
    return res.status(400).json({ message: "OTP invalid" });

  if (Date.now() > user.expiresAT)
    return res.status(400).json({ message: "OTP expired" });

  bcrypt.hash(user.userInfo.password, saltround, (err, hash) => {
    let sql = `insert into signin(name,email,password,city,gender) values(?,?,?,?,?)`;
    db.query(sql, [
      user.userInfo.name,
      user.userInfo.email,
      hash,
      user.userInfo.city,
      user.userInfo.gender
    ]);
    delete userdata[useremail];
    res.json({ message: "signin successfully" });
  });
});


app.post("/signup", jsonParser, urlParser, (req, res) => {
  let { email, password } = req.body;

  let sql = `select * from signin where email=?`;
  db.query(sql, [email], async (err, result) => {
    if (result.length === 0)
      return res.status(400).json({ message: "Incorrect Email" });

    let user = result[0];
    let ok = await bcrypt.compare(password, user.password);
    if (!ok)
      return res.status(400).json({ message: "Incorrect Password" });

    let token = tokengenrate(user.userid, user.role);
    res.json({ token, role: user.role, message: "SignUp Successfully" });
  });
});

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const uploadPath = path.join(__dirname, "imges"); // fixed folder name
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  }
});
const uplode = multer({ storage });

app.post("/AddToCart", uplode.array("imges"), Tokenvarify, (req, res) => {
  let { category, productname, brand,price, content,discount } = req.body || {};
  console.log("BODY:", req.body);
  console.log("FILES:", req.files);

  let imgpath = (req.files || []).map(f => f.filename);

  let sql = `insert into imgcontent(category,productname,brand,price,content,discount)
             values(?,?,?,?,?,?)`;

  db.query(sql, [category, productname, brand, price, content,discount], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "DB error" });
    }

    let pid = result.insertId;
    let q = `insert into imgfile(imgfile,pid) values(?,?)`;

    imgpath.forEach(filename => {
  db.query(q, [filename, pid], (err, result) => {
    if (err) console.log("Error saving image:", err);
    else console.log("Image saved:", filename);
  });
});

    res.json({ message: "add" });
  });
});

app.get("/homepage", (req, res) => {
 const sql = `
      SELECT 
    content.productID,
    content.productname,
    content.category,
    content.brand,
    content.price,
    content.content,
    IFNULL(files.noimg, 0) AS noimg,
    IFNULL(filepath.imgfile, 'no-image.png') AS imgfile
FROM imgcontent AS content
LEFT JOIN (
    SELECT 
        pid,
        COUNT(*) AS noimg,
        MIN(imgID) AS imgID
    FROM imgfile
    GROUP BY pid
) AS files 
    ON content.productID = files.pid
LEFT JOIN imgfile AS filepath 
    ON filepath.imgID = files.imgID
WHERE content.category = 'mobile';`;
db.query(sql,(error,result)=>{
  if (error) {
      console.log(error);
      return res.status(500).json({ message: "DB error" });
    }
   
    res.status(200).json(result);
})
});
app.post('/placeorder',Tokenvarify,(req,res)=>{

let{address,payment,item}=req.body
  if (
    !address ||
    !address.fulldelivery ||
    !address.Building ||
    !address.pin
  ) {
    return res.status(200).json({ message: "address required" });
  }
let{fulldelivery, Building, pin}=address
let{itemprice, discount, total}=payment
  const id = req.user.userid;
let sql3='insert into orderditem(productID, qty, productname, id) values ?';
let value=item.map(e=>[ 
  e.productID,
  e.qty,
e.productname,
id
])

db.query(sql3,[value],(error,result)=>{
  if(error) return res.status(500).json({message:'oreder item'})
    


let sql='insert into address(fulldelivery, Building, pin,id) values(?,?,?,?)';
db.query(sql,[fulldelivery, Building, pin,id],(error,result)=>{
  if(error) return res.status(500).json({message:'address faild'})

let sql2='insert into payment(itemprice, discount,total,id) values(?,?,?,?)';
db.query(sql2,[itemprice, discount,total,id],(error,result)=>{
  if(error) return res.status(500).json({message:'payment faild'})
   
    res.status(200).json({message:"order palced"})
    
 })
  })
 })
 })
app.get('/billing',(req,res)=>{
  let sql=`SELECT DISTINCT item.id,signin.email,productname,item.qty,addr.fulldelivery,addr.Building,addr.pin,py.itemprice,py.discount,py.total FROM orderditem as item
inner join address as addr on item.id=addr.id
inner join payment as py on addr.id=py.id
inner join signin  on py.id=signin.userid`
db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  return res.status(401).json(result)
console.log(result)
})
})
app.get('/profile',Tokenvarify,(req,res)=>{
  const id = req.user.userid;
  let sql=`select DISTINCT name,email,userid from signin where userid=?`
  db.query(sql,[id],(error,result)=>{
    if(error) console.log(error)
    if(result.length===0){
      return res.status(401).json({message:'user not resistration yet'})
    }
    res.status(200).json(result)
    console.log("sssss",result)
  })
})

app.get('/Mobile',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='mobile';`
db.query(sql,(error,result)=>{
  if(error)console.log(error)
    else
  return res.status(200).json(result)

})
})
app.get('/MobileAds',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='MobileAds ';`
db.query(sql,(error,result)=>{
  if(error)console.log(error)
    else
  return res.status(200).json(result)
console.log("resuuuuuuu",result)
})
})
app.get('/newlunches',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='newlunches ';`
db.query(sql,(error,result)=>{
  if(error)console.log(error)
    else
  return res.status(200).json(result)
console.log("resuuuuuuu",result)
})
})
app.get('/laptop',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
WHERE con.category = 'laptop '`;
  

db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  res.status(200).json(result)
console.log("ghjk",result)
})
})

app.get('/lapAds',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='Adslap';`

db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  res.status(201).json(result)
})
})
app.get('/Airbudes',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='Airbudes';`

db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  res.status(201).json(result)
})
})
app.get('/Watches',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='Watches';`
db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  res.status(201).json(result)
})
})
app.get('/tv',(req,res)=>{
  let sql=`SELECT con.*,img.imgfile FROM imgcontent as con
inner join imgfile as img on con.productID=img.pid
where con.category='TV';`

db.query(sql,(error,result)=>{
  if(error) console.log(error)
    else
  res.status(201).json(result)
})
})
app.listen(4000, () => console.log("Backend running on 4000"));
