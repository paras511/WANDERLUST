const User = require("../models/user.js");
const Listing = require("../models/listing.js");

module.exports.renderProfile = async(req,res)=>{
    const userListings = await Listing.find({ owner: req.user._id });
    res.render("users/profile.ejs", { user: req.user, userListings });
}

module.exports.renderSignUpForm = (req,res)=>{
    res.render("users/signup.ejs");
}

module.exports.signup = async(req,res,next)=>{
    try{
        let{username, email,password}= req.body;
        const newUser = new User({email, username});
       const registeredUser = await  User.register(newUser, password);
       console.log(registeredUser);

       req.login(registeredUser, (err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "Welcome to Wander Lust!");
       res.redirect("/listings");
       })

       
    }catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
    
}


module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
}


module.exports.login = async(req, res)=>{
    req.flash("success", "Welcome to wanderlust! You are logged in!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout = (req,res, next)=>{
    req.logout((err)=>{
        if(err){
          return  next(err);
        }
        req.flash("success", "You are logged out now!");
        res.redirect("/listings");
    })
}