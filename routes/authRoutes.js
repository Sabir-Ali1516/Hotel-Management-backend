import express from 'express'
import { getAllProduct,getProductbyID,getProductbyCAT,getProductbyName,CatWiseNoOfProducts,getProducts,addproduct,updateproduct  } from '../controller/productController.js'
import { getAllcustomer,addcustomer,getpwd,getcomppwd,authlogin,getEmail,updatecustomer,changepwd } from '../controller/customerController.js'
import apiKeyMiddleware from '../middleware/authMiddleWare.js'
import authMiddleware from '../middleware/jwtMiddleware.js'
import { addOrder } from '../controller/orderController.js'
import { confirmPayment } from '../controller/webhookController.js'

//----------------file uploading----------------------

import upload from '../middleware/upload.js'
import fs from 'fs'

const router=express.Router()

router.get('/getAllProduct/:page/:pagesize/:sortby/:cat',apiKeyMiddleware,getAllProduct)
router.get('/getProductbyID/:ID',getProductbyID)
router.get('/getProductbyCAT/:CAT',getProductbyCAT)
router.get('/getProductbyName/:NAME',getProductbyName)
router.get('/getAllcustomer',authMiddleware,getAllcustomer)
router.post('/addcustomer',addcustomer)
router.get('/catproducts',CatWiseNoOfProducts)

router.get('/getpwd/:pwd',getpwd)

router.get('/getcomppwd/:pwd/:cpwd',getcomppwd)

router.post('/authlogin',authlogin)

router.get('/getEmail/:email',getEmail)

router.post('/updatecustomer',updatecustomer)

router.get('/changepwd/:email/:pwd',changepwd)

router.get('/getProducts',getProducts)

router.post('/addorder',addOrder)
router.post('/webhook',confirmPayment)

router.post('/addproduct',upload.single('image'),addproduct)

router.post('/updateproduct',upload.single('image'),updateproduct)

router.get('/images/:imageName',(req,res)=>{

const imageName=req.params.imageName

const readStream=fs.createReadStream(`uploads/${imageName}`)

readStream.pipe(res)

})

export default router