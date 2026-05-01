import customerModel from '../model/customer.model.js'
import hashPassword from '../utilities/hashpassword.js'
import comparePassword from '../utilities/comppassword.js'
import jwt from 'jsonwebtoken'

const getAllcustomer = async (req, res) => {

    const customers = await customerModel.find()
    res.json({ customers })

}

const getpwd = async (req, res) => {

    const pwd=req.params.pwd
    const hashpwd=await hashPassword(pwd)
   
    res.status(200).json({
            success:true,
            msg:"your new pwd="+hashpwd
        })

}

const getcomppwd = async (req, res) => {

    const pwd=req.params.pwd
    const cpwd=req.params.cpwd

    const result=await comparePassword(pwd,cpwd)
   
    res.status(200).json({
            success:true,
            msg:"compare pwd result ="+result
        })

}


const authlogin = async (req, res) => {

    //const pwd=req.params.pwd
    //const email=req.params.email
    const {email,pwd}=req.body   

     const noofrec2=await customerModel.find({email:email}).countDocuments()

     if (noofrec2==0)
     {
           return res.status(200).json({
            success:true,
            msg:"email id does not exist please choose different",
            customers:[],
        })

    }
    else
    {
    const customer=await customerModel.find({email:email})

    const cpwd=customer[0].pwd

    const result=await comparePassword(pwd,cpwd)

    const tokenData={
        _id:customer._id,
        email:email
    }

    const token=await jwt.sign(tokenData,"Abcd12345678!?",{expiresIn:60*60*8})
   
    res.status(200).json({
            success:result,
            customers:customer,
            token:token,
            msg:"compare pwd result ="+result
        })
    }
}

const addcustomer = async (req, res) => {

    const {name,email,pwd,address}=req.body   
    
     const noofrec2=await customerModel.find({email:email}).countDocuments()

     if (noofrec2>0)
     {
           return res.status(200).json({
            success:true,
            msg:"email id already exist please choose different"
        })

    }
    else
    {

    const noofrec = await customerModel.find().countDocuments()
    const maxid = noofrec + 1
    const hashpwd=await hashPassword(pwd)

    const customer1 = {
        customerNumber: maxid,
        customerName: name,
        contactLastName: name,
        contactFirstName: name,
        phone: "40.67.85552",
        addressLine1: address,
        addressLine2: address,
        city: "karachi",
        state: null,
        postalCode: "440002",
        country: "France",
        salesRepEmployeeNumber: "1370",
        creditLimit: "118200",
        email: email,
        file: pwd,
        pwd: hashpwd,
        type: "M"
    }

    const customer=new customerModel(customer1)

    await customer.save().then(()=>{

        res.status(200).json({
            success:true,
            msg:"Your registration has been completed with id="+maxid
        })
    }).catch((err)=>{
        res.status(400).json({
            success:false,
            msg:"Your registration has not been completed due to"+err
        })
    })
    }
}

const updatecustomer = async (req, res) => {

    const {name,email,address,cno}=req.body
    
    //const name2=req.params.name
    //const email=req.params.email
    //const address=req.params.address
    //const cno=req.params.cno
    const customer1 = {       
        customerName: name,
        contactLastName: name,
        contactFirstName: name,
        phone: "40.67.85552",
        addressLine1: address,
        addressLine2: address,
        city: "karachi",
        state: null,
        postalCode: "440002",
        country: "France",
        salesRepEmployeeNumber: "1370",
        creditLimit: "118200",
        email: email        
    }

    await customerModel.updateMany(
        {customerNumber:cno},
        {$set:customer1}
    ).then(()=>{
        res.status(200).json({
            success:true,
            msg:"Your Profile has been updated"
        })
    }).catch((err)=>{
        res.status(400).json({
            success:false,
            msg:"Your Profile has been updated due to"+err
        })
    })
    
}


const changepwd = async (req, res) => {

    //const {email,pwd}=req.body    
    const email=req.params.email
    const pwd=req.params.pwd
    const hashpwd=await hashPassword(pwd)
    
    await customerModel.updateOne(
        {email:email},
        {$set:{pwd:hashpwd}}
    ).then(()=>{
        res.status(200).json({
            success:true,
            msg:"Your Password has been updated"
        })
    }).catch((err)=>{
        res.status(400).json({
            success:false,
            msg:"Your Password has not been updated due to"+err
        })
    })
    
}

const getEmail = async (req, res) => {

    const email=req.params.email
    const noofrec=await customerModel.find({email:email}).countDocuments()

     if (noofrec>0)
     {
           return res.status(200).json({
            success:true,
            msg:"email id already exist please choose different"
        })

    }
    else
    {
         return res.status(200).json({
            success:false,
            msg:"email id not exist"
        })
    }
   
}

export { getAllcustomer, addcustomer,getpwd,getcomppwd,authlogin,getEmail,updatecustomer,changepwd }