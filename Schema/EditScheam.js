const mongoose = require("mongoose");

const editProfileSchema = new mongoose.Schema({
    FirstName: {
        type: String,
        required: true,
    },
    LastName: {
        type: String,
        required: true,
    },
  email: {
    type: String,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"],
  },

  password: {
    type: String,
    minlength: 6,
  },

  profilePic: {
    type: String,
  },
});

module.exports = mongoose.model("EditProfile", editProfileSchema);
