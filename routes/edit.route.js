const express = require("express");
const router = express.Router();
const multer = require("multer");
const SignupUser = require("../Schema/SignupSchema");
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcrypt");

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

router.patch(
  "/updateProfile",
  upload.single("profilePic"),
  async (req, res) => {
    try {
      const { firstname, lastname, email, password } = req.body;
      const updateData = {
        FirstName: firstname,
        LastName: lastname,
      };

      if (password) {
        updateData.password = await bcrypt.hash(password, 10);
      }

      if (req.file) {
        updateData.profilePic = path.join('uploads', req.file.filename).replace(/\\/g, "/");
      }

      const updatedUser = await SignupUser.findOneAndUpdate(
        { email: email },
        updateData,
        { new: true }
      );

      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      // Create a user object that matches what the frontend expects
      const userToReturn = {
          firstname: updatedUser.FirstName,
          lastname: updatedUser.LastName,
          email: updatedUser.email,
          profilePic: updatedUser.profilePic,
      };

      res.status(200).json({ message: "Profile updated successfully", user: userToReturn });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Server error updating profile" });
    }
  }
);

module.exports = router;