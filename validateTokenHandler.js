const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateTokenHandler = asyncHandler(async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization; // ✅ lowercase

  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: "User is not authorized" });
      }

      // ✅ Attach decoded user to request
      req.user = decoded.user;

 // <-- Now you’ll see the decoded payload

      next(); // ✅ move to next middleware/route
    });
    if(!token){
        res.status(401);
        throw new Error("Not authorized, no token");
    }
  } 
});

module.exports = validateTokenHandler;
