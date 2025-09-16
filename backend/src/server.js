const app=require(".");
const { connectDB } = require("./config/db");

PORT = 5454
app.listen(PORT, async()=>{
    await connectDB();
    console.log("ecommerce api listing on port : ", PORT);
    
})