import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {

    const token = req.header("Authorization");// Read API key from headers

    if (!token) {
        return res.status(401).json(
            {
                message: "Access Denied"

            }
        )
    }

    try {
        const verified = jwt.verify(token, "Abcd12345678!?")
        req.user = verified
        next()
    }
    catch {
        return res.status(403).json(
            {
                message: "InValid Token"

            }
        )
    }
};

export default authMiddleware;
