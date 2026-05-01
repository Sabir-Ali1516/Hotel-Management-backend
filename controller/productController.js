import productModel from '../model/product.model.js'


const getProducts = async (req, res) => {


    await productModel.find({}).then((products) => {
        res.json({ products })
    }).catch((err) => {
        console.log("error due to", err)
    })


}


const addproduct = async (req, res) => {

    const { name, cat, price, vendor } = req.body
    
    const filename= req.file.originalname

    const imagename="Aptech"+'-'+ filename;

    const noofrec = await productModel.find().countDocuments()
    const maxid = noofrec + 1

    const product1 = {
        productName: name,
        productLine: cat,
        productVendor: vendor,
        buyPrice: price,
        productID: maxid,
        image:imagename
    }

    const product = new productModel(product1)

    await product.save().then(() => {

        res.status(200).json({
            success: true,
            msg: "Your product has been add with id=" + maxid
        })
    }).catch((err) => {
        res.status(400).json({
            success: false,
            msg: "Your product has not been completed due to" + err
        })
    })
}


const getAllProduct = async (req, res) => {

    const page = req.params.page
    const pagesize = req.params.pagesize
    const skiprec = (page - 1) * pagesize
    const sortby = req.params.sortby || "buyPrice";
    const cat = req.params.cat

    const products = await productModel
        .find(
            { productLine: { $regex: new RegExp(cat, 'i') } }
        )
        .skip(skiprec)
        .limit(pagesize)
        .sort({ [sortby]: 1 })

    res.json({ products })

}

const getProductbyID = async (req, res) => {
    const id = req.params.ID

    await productModel.find({ productID: id }).then((products) => {
        res.json({ products })
    }).catch(() => {
        return res.status(500).send(
            {
                success: false,
                message: "record not found"
            }
        )
    })


}


const getProductbyCAT = async (req, res) => {

    const cat = req.params.CAT
    const products = await productModel.find({ productLine: cat })

    if (products.length === 0) {
        return res.status(500).send(
            {
                success: false,
                message: "record not found"
            }
        )
    }
    else {
        res.json({ products })
    }

}


const getProductbyName = async (req, res) => {

    const name = req.params.NAME
    const products = await productModel.find(
        { productName: { $regex: new RegExp(name, 'i') } }

    )

    if (products.length === 0) {
        return res.status(500).send(
            {
                success: false,
                message: "record not found"
            }
        )
    }
    else {
        res.json({ products })
    }

}


const CatWiseNoOfProducts = async (req, res) => {

    productModel.aggregate(
        [
            {
                $group: {
                    _id: "$productLine",
                    totalnoofproduct: { $sum: 1 }

                }
            },

            {
                $sort: { _id: -1 }
            }
        ]
    )
        .then((data) => {
            res.json({ data })
        }).catch((err) => {
            return res.status(500).send(
                {
                    success: false,
                    message: "record not found"
                }
            )
        })

}

const updateproduct = async (req, res) => {

    const { name, cat, price, vendor,id } = req.body
    
    const filename= req.file.originalname

    const imagename="Aptech"+'-'+ filename;

    const product1 = {
        productName: name,
        productLine: cat,
        productVendor: vendor,
        buyPrice: price,       
        image:imagename
    }

    await productModel.updateMany(
        { productID: id},
        { $set: product1 }
    ).then(() => {

        res.status(200).json({
            success: true,
            msg: "Your product has been updated"
        })
    }).catch((err) => {
        res.status(400).json({
            success: false,
            msg: "Your product has not been updated due to" + err
        })
    })
}


export { getAllProduct, getProductbyID, getProductbyCAT, getProductbyName, CatWiseNoOfProducts, getProducts,addproduct,updateproduct  }