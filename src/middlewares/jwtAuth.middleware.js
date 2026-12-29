import jwt from 'jsonwebtoken';

const jwtAuth= (req,res,next)=>{
    // const token=req.headers['authorization'];
    const token = req.cookies?.token;
    
    if(!token){
        return res.send(401).send("Unauthorized");
    }

    try{
        const payload= jwt.verify(token,'AIb6d35fvJM4O9pXqXQNla2jBCH9kuLz');
        // console.log(payload);
        req.userId= payload.userId;
        req.type = payload.type
    }catch(err){
        console.log(err);
        return res.status(401).send('Unauthorized');
    }

    next();
}

export default jwtAuth