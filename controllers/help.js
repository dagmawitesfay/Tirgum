const mongoose = require("mongoose")
const Help = require("../models/Help")

module.exports = {
  helpOrganization: async (req, res) => {
    try {
    const organization = await Help.find().lean()
      return res.render("helporganization.ejs", {
        organization,
      });
    } catch (error) {
     res.status(500).send("Unable to load help organization")

    }
  } ,
   getDetailOrganization : async (req,res)=>{
          try{
              if (!mongoose.isValidObjectId(req.params.id)) return res.sendStatus(404)

              // Help organizations are shared, so there is no user_id to filter by
              const helpDetail = await Help.findById(req.params.id).lean()

              if (!helpDetail) return res.sendStatus(404)
  
              res.render("detailHelpOrganization.ejs", {detail:helpDetail})
          } catch(err){
              console.log(err)
              res.sendStatus(500)
          }
      }
};
