const express = require('express');
const path = require('path');
const app = express();
const port = 4365 ;
app.use(express.static(path.join(__dirname,'public')));
app.use(express.json());



app.get('/',(req,res)=>{res.sendFile(__dirname + '/index.html')});

// זה הדרך שלי לחבר בין הפעולות של השרת שנמצאות בקובץ מוצרים
// ככה שאני יוכל לפתוח דפים שונים עם פעולות שונות בשרת אחד
//והשורה התחתונה אומרת לך לנתיב שצבוע בכתום ותקבל את השורה הראשונה שהיא בעצם הדף עצמו שבו רשומות כל הפקודות
//ככה שבנתיב של האתר אני כאילו שם את הנתיב שרשום פה למטה ואחריו את הנתיבים שרשומים בתוך הקובץ עצמו
const products = require('./routs/products');
app.use('/products',products);











app.listen(port,()=>{console.log(`http://localhost:${port}`);})
