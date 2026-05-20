const mongoose =  require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = mongoose.Schema({
    username :{type: String, required:[true, 'username is required']},
    email:{type:String,
        unique:true,
        lowercase:true,
         match: [/.+\@.+\..+/, 'Please enter a valid email address'] ,
        required:[true,'Email is required']
    },
    password: {type:String, minlength:[8, "Must have atleast 8 characters"], required:true}
}, { timestamps: true });
//hash the password here rather than doing at route level
userSchema.pre("save", async function(next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

const User = mongoose.model("User", userSchema);

module.exports = User;