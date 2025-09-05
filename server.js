const express = require('express');
const app = express();
const port = 4365 ;
const path = require('path');
app.use(express.static(path.join(__dirname)));
app.use(express.json());









app.listen(port,()=>{console.log(`http://localhost:${port}`);})
