const express = require('express');
const router = express.Router();
const path = require('path');
//ספרייה של קבצים
const multer = require('multer');
//ספרייה שנותנת לי לערוך קבצים שנמצאים בשרת ע"י פקודות
const fs = require('fs');



let products = [];
let nextId = 1;


if(!fs.existsSync('images')){
    fs.mkdirSync('images');
}

//אובייקט להעלאת קבצים
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null,'/uploads');
    },
    filename: (req, file, cb) => {
        let id = req.params.id ? req.params.id : nextID;
        let finalFileName = `${id}${path.extname(file.originalname)}`;
        cb(null,finalFileName);
    }
});
const upload = multer({ storage:storage });

// router אלא אני אכתוב  app מכיוון שזה קובץ מכוון ולא הקובץ של השרת עצמו אני לא אכתוב
router.get("/arr",(req,res)=>{
res.json(products);
});


router.post("/add",upload.single('myFile'),(req,res)=>{
    let name = req.body.name;
    if(!name){
       return res.json({message:"please enter a valid text"});
    }
        
        let id = nextId++;
        let price = req.body.price;
        let filename = req.file ? req.file.filename : null;
        let product = {id,name,price:parseFloat(price),filename};
        products[id] = product;
        res.json({message:"ok the product has been added"});
    

});


router.delete('/:id',(req,res)=>{
 let currentId = Number(req.params.id);

 if(isNaN(currentId)){
    return res.json({message:"id is not valid"});
 }

 let product = products[currentId];

 if(!product){
        return res.json({message:"not exist"});
    }
products[currentId] = null;
if(product.filename){
if(fs.existsSync(path.join('images',product.filename))){
    fs.unlinkSync(path.join('images',product.filename));
}
}

res.json({message:"this item deleted"});
});

router.get('/:id',(req,res)=>{
    let id = Number(req.params.id);

 if(isNaN(id)){
    return res.json({message:"id is not valid"});
 }

 let product = products[id];

 if(!product){
        return res.json({message:"not exist"});
    };
    res.json(product);
})


router.patch("/:id",upload.single('myFile'),(req,res)=>{
    let id = Number(req.params.id);

 if(isNaN(id)){
    return res.json({message:"id is not valid"});
 }

 let product = products[id];

 if(!product){
        return res.json({message:"not exist"});
    };

    let oldFileName = product.filename;
    let newFileName = req.file ? req.file.filename : null;

    if(oldFileName && newFileName && newFileName !== oldFileName){
        if(fs.existsSync(path.join('images',oldFileName))){
           fs.unlinkSync(path.join('images',oldFileName));
        }
        product.filename = newFileName;
    }
 
 let name = req.body.name;
 let price = parseFloat(req.body.price);
 if(name) product.name = name;
 if(price) product.price = price;

 res.json({message:"updated"});

});


//ופה אני שולח אותו לקובץ השרת
module.exports = router;