const Joi = require("joi");

exports.validateProgram = (req,res,next)=>{
  const schema = Joi.object({
    programId: Joi.string().required(),
    name: Joi.string().required(),
    category: Joi.string().required(),
    level: Joi.string().valid("Beginner","Intermediate","Advanced"),
    price: Joi.number().min(0).required()
  });

  const { error } = schema.validate(req.body);

  if(error){
    return res.status(400).json({
      success:false,
      message:error.details[0].message,
      data:null
    });
  }

  next();
};