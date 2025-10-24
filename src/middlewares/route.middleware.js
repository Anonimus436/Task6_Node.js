const auth = (choise , choise2 , choise3) =>{
return (req , res , next) =>{
    const {name} = req.params ;
    if(name === choise || name === choise2 || name === choise3){
        next();
    }else{
        return res.status(400).json({mesaage : "the product Not Found"}) ;
    }
}
}
module.exports = auth ;