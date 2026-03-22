const checkUserMatch = (req, res, next) => {
    const paramUserId = req.params.userId; 
    const loggedInUserId = req.userId;     

    if (paramUserId !== loggedInUserId) {
        return res.status(403).json({
            message: "User not authorised to access this page"
        });
    }

    next();
};

module.exports = checkUserMatch;