const{s3Client} = require("@aws-sdk/client-s3")
const client = new s3Client({
    region: process.env.AWS_REGION,
    credentials: {  
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
})
module.exports = client