const main = require("../model/user")

exports.mainpage = async(req, res) =>{
   const data = await main.find()
   res.render("index.ejs", {data, edit:null})
}

exports.creatpage = async(req, res) =>{
   const data = req.query
   if(data.id != ""){
      await main.findByIdAndUpdate(data.id, data)
   }else{
   await main.create(data)
   }
   res.redirect("/")
}

exports.delpage = async(req, res) =>{
   const del = req.params.id
   await main.findByIdAndDelete(del)
   res.redirect("/")
}

exports.uppage = async(req, res) =>{
const up = req.params.id
const edit = await main.findById(up)
const data = await main.find()
res.render("index.ejs",{edit, data})

}