import jwt from "jsonwebtoken";

export function authUser(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "unauthorized",
                success: false,
                err: "no token provided"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "unauthorized",
            success: false,
            err: error.message
        });
    }
}