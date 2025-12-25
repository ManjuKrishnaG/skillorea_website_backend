const express = require('express');
const router = express.Router();
const teamMemberController = require('../controllers/teamMemberController');
const multer = require("multer");
const path = require("path");

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET all members
router.get('/', teamMemberController.getAllTeamMembers);

// GET a single member by ID (for edit page)
router.get('/:id', teamMemberController.getTeamMemberById);

// POST new member
router.post('/', upload.single("image"), teamMemberController.createTeamMember);

// PUT update member (with image upload)
router.put('/:id', upload.single("image"), teamMemberController.updateTeamMember);

// DELETE member
router.delete('/:id', teamMemberController.deleteTeamMember);


module.exports = router;
