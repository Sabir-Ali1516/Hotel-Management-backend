const API_KEYS=new Set(["Abcd123456789@|"]);// ✅ Store key in an array inside Set
//Abcd123456789@|

const apiKeyMiddleware = (req,res,next)=>{
const apiKey=req.header("x-api-key");// Read API key from headers

if (!apiKey||!API_KEYS.has(apiKey))
    {
       return res.status(403).json({message:"Forbidden: Invalid API Key"});
}
next();// Continue to the actual route
};

export default apiKeyMiddleware;
