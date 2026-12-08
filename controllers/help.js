const mongoose = require("mongoose")
const Help = require("../models/Help")
const Letter = require("../models/Letter")

 const matches = {
  health: ["Health"],
  housing: ["Housing"],
  immigration: ["Immigration", "Legal"],
  benefits: ["Benefits", "Legal"],
  school: [],
  other: [],
};

module.exports = {
  helpOrganization: async (req, res) => {
    try {
    const letters = await Letter.find({user_id:req.user._id}).select("category")
    const organization = await Help.find().lean()

    // for matching logic
    const matchedCategories= [] 
    letters.forEach((letter)=>{
    const helpCategories = matches[letter.category] || []  
  
      helpCategories.forEach((cat)=> {
      if(!matchedCategories.includes(cat)){
        matchedCategories.push(cat)
      }
    })
    })
      return res.render("helporganization.ejs", {
        organization,
        matchedCategories
      });
    } catch (error) {
     res.status(500).send("Unable to load help organization")

    }
  } ,
   getDetailOrganization : async (req,res)=>{
          try{
              if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404)

        
              const helpDetail = await Help.findById(req.params.id).lean()

              if (!helpDetail) return res.sendStatus(404)
  
              res.render("detailHelpOrganization.ejs", {detail:helpDetail})
          } catch(err){
              console.log(err)
              res.sendStatus(500)
          }
      }
};
