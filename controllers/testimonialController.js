const Testimonial = require("../models/testimonial");

// Add a testimonial
// exports.addTestimonial = async (req, res) => {
//   try {
//     const { fullName, review } = req.body;
//     const newTestimonial = new Testimonial({
//       fullName,
//       review,
//       image: req.file ? req.file.filename : null, // Store filename if uploaded
//     });

//     await newTestimonial.save();
//     res.status(201).json({ message: "Testimonial added successfully!" });
//   } catch (error) {
//     res.status(500).json({ message: "Error adding testimonial", error });
//   }
// };



// exports.addTestimonial = async (req, res) => {
//   try {
//     const { fullName, review } = req.body;

//     // Check character limit
//     if (review.length < 10 || review.length > 300) {
//       return res.status(400).json({ message: "Review must be between 10 and 300 characters." });
//     }

//     const newTestimonial = new Testimonial({
//       fullName,
//       review,
//       image: req.file ? req.file.filename : null,
//     });

//     await newTestimonial.save();
//     res.status(201).json({ message: "Testimonial added successfully!" });
//   } catch (error) {
//     res.status(500).json({ message: "Error adding testimonial", error });
//   }
// };



exports.addTestimonial = async (req, res) => {
  try {
    const { fullName, review } = req.body;

    // Check character limit
    if (review.length < 10 || review.length > 300) {
      return res.status(400).json({
        status: 400,
        message: "Review must be between 10 and 300 characters."
      });
    }

    const newTestimonial = new Testimonial({
      fullName,
      review,
      image: req.file ? req.file.filename : null,
    });

    await newTestimonial.save();

    res.status(201).json({
      status: 201,
      message: "Testimonial added successfully!",
      testimonial: newTestimonial
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error adding testimonial",
      error: error.message
    });
  }
};



// Fetch all testimonials
// exports.getTestimonials = async (req, res) => {
//   try {
//     const testimonials = await Testimonial.find();
//     res.json(testimonials);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching testimonials", error });
//   }
// };

// Fetch all testimonials (Modified to include short and full review)
exports.getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });

    const formattedTestimonials = testimonials.map(testimonial => ({
      _id: testimonial._id,
      fullName: testimonial.fullName,
      shortReview: testimonial.review.split(" ").slice(0, 4).join(" ") + "...",
      fullReview: testimonial.review, // Send full review for modal
      image: testimonial.image
    }));

    res.json(formattedTestimonials);
  } catch (error) {
    res.status(500).json({ message: "Error fetching testimonials", error });
  }
};


// Fetch single testimonial by ID
exports.getTestimonialById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ message: "Testimonial not found" });
    }
    res.json(testimonial);
  } catch (error) {
    res.status(500).json({ message: "Error fetching testimonial", error });
  }
};

// Update testimonial
// exports.updateTestimonial = async (req, res) => {
//   try {
//     const { fullName, review } = req.body;
//     const updatedData = { fullName, review };

//     if (req.file) {
//       updatedData.image = req.file.filename;
//     }

//     const updatedTestimonial = await Testimonial.findByIdAndUpdate(req.params.id, updatedData, { new: true });

//     if (!updatedTestimonial) {
//       return res.status(404).json({ message: "Testimonial not found" });
//     }

//     res.json({ message: "Testimonial updated successfully!", updatedTestimonial });
//   } catch (error) {
//     res.status(500).json({ message: "Error updating testimonial", error });
//   }
// };

exports.updateTestimonial = async (req, res) => {
  try {
    const { fullName, review } = req.body;
    const updatedData = { fullName, review };

    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const updatedTestimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!updatedTestimonial) {
      return res.status(404).json({
        status: 404,
        message: "Testimonial not found"
      });
    }

    res.status(200).json({
      status: 200,
      message: "Testimonial updated successfully!",
      testimonial: updatedTestimonial
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: "Error updating testimonial",
      error: error.message
    });
  }
};


// Delete testimonial
exports.deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTestimonial = await Testimonial.findByIdAndDelete(id);

    if (!deletedTestimonial) {
      return res.status(404).json({ message: "Testimonial not found" });
    }

    res.json({ message: "Testimonial deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting testimonial", error });
  }
};
