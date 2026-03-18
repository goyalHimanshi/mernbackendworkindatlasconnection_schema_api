const mongoose=require("mongoose");
const dns=require("dns");
dns.setServers(
    [
        '1.1.1.1',
        '8.8.8.8'
    ]
)
async function connectDb(){
await mongoose.connect(
    "mongodb+srv://himanshigoyal:himanshigoyal@cluster0.lknn1wl.mongodb.net/halley")
console.log(mongoose.connection.host);
}
module.exports=connectDb;