const express = require("express");
const router = express.Router();
const SignupUser = require("../Schema/SignupSchema");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post("/", upload.single("profilepic"), async (req, res) => {
  const { firstname, lastname, email, password } = req.body;

  if (!firstname || !lastname || !email || !password) {
    return res.status(400).json({ msg: "Please enter all fields" });
  }

  try {
    const existingUser = await SignupUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const newUser = new SignupUser({
      FirstName: firstname,
      LastName: lastname,
      email,
      password,
    });

    if (req.file) {
      newUser.profilePic = path.join('uploads', req.file.filename).replace(/\\/g, "/");
    }

    const savedUser = await newUser.save();
    res.json({
      msg: "User created successfully",
      user: {
        id: savedUser._id,
        FirstName: savedUser.FirstName,
        LastName: savedUser.LastName,
        email: savedUser.email,
        profilePic: savedUser.profilePic,
      },
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
