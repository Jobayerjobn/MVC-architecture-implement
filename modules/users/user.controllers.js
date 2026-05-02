import User from './user.model.js';

export const createUser = async (req, res, next) => {
    try{
        const user = await User.create(req.body);
        
        req.status(201).json({
            success: true,
            data: user,

        })

    }
    catch(error){ //if catch error
        next(error); // send globally error handler middleware

    }
};

export const getUsers = async (req, res, next) => {
    try {
        const users = User.find();
        res.json({
            success: true,
            data: User,

        })
    }catch(error){
        next(error);
    }

}