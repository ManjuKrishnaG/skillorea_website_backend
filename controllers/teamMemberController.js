const TeamMember = require('../models/TeamMember');




exports.getAllTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find()
      .populate("category")
      .sort({ createdAt: -1 });

    // Add full image URL for each member
    const updatedMembers = members.map((member) => ({
      ...member._doc,
      // imageUrl: `${req.protocol}://${req.get("host")}/uploads/${member.image}`,
      imageUrl: `${req.protocol}://${req.get("host")}/uploads/${member.image.replace(/\\/g, "/")}`,
    }));

    res.status(200).json(updatedMembers);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch team members",
      error,
    });
  }
};



exports.getTeamMemberById = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Team member not found' });
    }

    const memberData = {
      ...member._doc,
      // imageUrl: `${req.protocol}://${req.get("host")}/uploads/${member.image}`,
      imageUrl: `${req.protocol}://${req.get("host")}/uploads/${member.image.replace(/\\/g, "/")}`,

    };

    res.status(200).json(memberData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team member', error });
  }
};







exports.createTeamMember = async (req, res) => {
  try {
    const { name, designation, category, description } = req.body;
    const image = req.file ? req.file.filename : null;

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!name || !image) {
      return res.status(400).json({ message: "Name and image are required." });
    }

    const newMember = new TeamMember({
      name,
      designation,
      category,
      description,
      image,
    });

    await newMember.save();
    res.status(201).json(newMember);
  } catch (error) {
    console.error("Error adding team member:", error);
    res.status(500).json({ message: "Server error while adding team member" });
  }
};





const path = require("path");
const fs = require("fs");

exports.updateTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Team member not found" });

    const { name, designation, category, description } = req.body;

    member.name = name || member.name;
    member.designation = designation || member.designation;
    member.category = category || member.category;
    member.description = description || member.description;

    if (req.file) {
      // Remove old image file
      if (member.image) {
        const oldImagePath = path.join(__dirname, "..", "uploads", member.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      // Save new filename
      member.image = req.file.filename;
    }

    await member.save();
    res.json({ message: "Team member updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


// Delete a team member
exports.deleteTeamMember = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMember = await TeamMember.findByIdAndDelete(id);

    if (!deletedMember) {
      return res.status(404).json({ error: 'Team member not found.' });
    }

    res.status(200).json({ message: 'Team member deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Server error while deleting team member.' });
  }

};


