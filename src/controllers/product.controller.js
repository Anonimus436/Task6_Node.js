let products = [
    {
        id: 1,
        name: "Laptop",
        price: 999.99,
        category: "Electronics",
        description: "High-performance laptop for programming"
    },
    {
        id: 2, 
        name: "Mouse",
        price: 29.99,
        category: "Electronics",
        description: "Wireless computer mouse"
    },
    {
        id: 3,
        name: "Keyboard",
        price: 79.99,
        category: "Electronics", 
        description: "Mechanical gaming keyboard"
    }
];

class ProductController {
    getAllProduct = (req , res) =>{
    res.status(200).json({message : "Get Products successfully" , products})
    }


    getSpecificProduct = (req , res) =>{
    const {id} = req.params ;
    const oneproduct = products.find(e => e.id == id );
    res.status(200).json({message : "Get the specific product successfully" , oneproduct})
    }


    AddNewProduct = (req , res) => {
    const {id , name , price , category , description} = req.body ;
    if(!id){
    return res.status(400).json({message : "Empty id"});
    }
    if(!name){
    return res.status(400).json({message : "Empty name"});
    }
    if(!price){
    return res.status(400).json({message : "Empty price"}); 
    }
    if(!category){
    return res.status(400).json({message : "Empty category"});
    }
    if(!description){
    return res.status(400).json({message : "Empty description"});
    }
    const add = products.push({id , name  , price , category   , description }); 
    res.status(201).json({message : "Added new product successfully" , add})
    }
    

    DeleteSpecificProduct = (req ,res) => {
    const {id} = req.params ;
    const remov = products.find(e => e.id == id);
    if(!remov){
    return res.status(404).json({message : "id Not Found"});
    }
    const Del = products.filter(e => e.id !== id);
    res.status(200).json({message: "Deleted a product successfully" , Del})
    }


    EditSpecificProduct = (req ,res) =>{
    const {id} = req.params ;
    const Edit = products.find(e => e.id == id);
    if(!Edit){
    return res.status(404).json({message : "id Not Found"});
    }

    const{name , price , category ,description} = req.body ;

    if(!name){  
    return res.status(400).json({message : "name Not Found"});
    }
    if(!price){
    return res.status(400).json({message : "price Not Found"});
    }
    if(!category){
    return res.status(400).json({message : "category Not Found"});
    }
    if(!description){
    return res.status(400).json({message : "description Not Found"});
    }

    Edit.name = name ;
    Edit.price = price ;
    Edit.category = category ;
    Edit.description = description ;

    res.status(200).json({message:"Updated product successfully" , Edit});
    }

    getinfo =  (req ,res) =>{
    res.status(200).json({message : "The Product is Exist"})
    }
}
module.exports = new ProductController();