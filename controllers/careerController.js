const Career = require('../models/Career');
const CareerApplication = require('../models/CareerApplication');


// exports.addJobVacancy = async (req, res) => {
//   try {
//     const jobData = req.body;
//     console.log(jobData)
//     // List of required fields
//     const requiredFields = [
//       "jobTitle", "location", "jobType", "datePosted", "experience",
//       "workingHoursStart", "workingHoursEnd", "workingDays", "vacancy",
//       "jobDescription", "salary", "benefits", "applicationProcess"
//     ];

//     // Check for missing fields
//     const missingFields = requiredFields.filter(field => !jobData[field]);

//     if (missingFields.length > 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//         missingFields
//       });
//     }

//     const newJob = new Career(jobData);
//     await newJob.save();

//     res.status(201).json({
//       success: true,
//       message: "Job vacancy added successfully",
//       job: newJob
//     });
//   } catch (error) {
//     console.error("Error adding job:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message
//     });
//   }
// };



exports.addJobVacancy = async (req, res) => {
  try {
    const jobData = req.body;
    console.log(jobData);

    // Required fields list
    const requiredFields = [
      "jobTitle", "location", "jobType", "datePosted", "experience",
      "workingHoursStart", "workingHoursEnd", "workingDays", "vacancy",
      "jobDescription", "salary", "benefits", "applicationProcess"
    ];

    // Check for missing fields
    const missingFields = requiredFields.filter(field => !jobData[field] || (Array.isArray(jobData[field]) && jobData[field].length === 0));

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
        missingFields
      });
    }

    // 🧠 Duplicate check: match all fields exactly
    const existingJob = await Career.findOne({
      jobTitle: jobData.jobTitle,
      location: jobData.location,
      jobType: { $all: jobData.jobType, $size: jobData.jobType.length },
      datePosted: jobData.datePosted,
      experience: jobData.experience,
      workingHoursStart: jobData.workingHoursStart,
      workingHoursEnd: jobData.workingHoursEnd,
      workingDays: jobData.workingDays,
      vacancy: jobData.vacancy,
      jobDescription: jobData.jobDescription,
      salary: jobData.salary,
      benefits: jobData.benefits,
      applicationProcess: jobData.applicationProcess
    });

    if (existingJob) {
      return res.status(400).json({
        success: false,
        message: "This job posting is already added."
      });
    }

    // Save if not duplicate
    const newJob = new Career(jobData);
    await newJob.save();

    res.status(201).json({
      success: true,
      message: "Job vacancy added successfully",
      job: newJob
    });
  } catch (error) {
    console.error("Error adding job:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};



// Fetch all job vacancies
// exports.getAllJobVacancies = async (req, res) => {
//   try {
//     const jobs = await Career.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, jobs });
//   } catch (error) {
//     console.error("Error fetching jobs:", error);
//     res.status(500).json({ success: false, message: "Server error", error: error.message });
//   }
// };

exports.deleteCareer = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCareer = await Career.findByIdAndDelete(id);

    if (!deletedCareer) {
      return res.status(404).json({ success: false, message: "Career not found" });
    }

    res.json({ success: true, message: "Career deleted successfully" });
  } catch (error) {
    console.error("Error deleting career:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//pagination

// Fetch paginated job vacancies
// exports.getAllJobVacancies = async (req, res) => {
//   try {
//     let { page, limit } = req.query;
//     page = parseInt(page) || 1;  
//     limit = parseInt(limit) || 2; 

//     const totalJobs = await Career.countDocuments(); 
//     const jobs = await Career.find()
//       .sort({ createdAt: -1 })
//       .skip((page - 1) * limit)
//       .limit(limit);

//     res.status(200).json({
//       success: true,
//       jobs,
//       totalJobs,
//       totalPages: Math.ceil(totalJobs / limit),
//       currentPage: page
//     });
//   } catch (error) {
//     console.error("Error fetching jobs:", error);
//     res.status(500).json({ success: false, message: "Server error", error: error.message });
//   }
// };


exports.getAllJobVacancies = async (req, res) => {
  try {
    let { page = 1, limit = 5, search = "" } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    // Build search filter (case-insensitive regex on jobTitle)
    const searchFilter = search
      ? { jobTitle: { $regex: search, $options: "i" } }
      : {};

    const totalJobs = await Career.countDocuments(searchFilter);
    const jobs = await Career.find(searchFilter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      jobs,
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit),
      currentPage: page
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};


// Fetch a single job vacancy by ID
exports.getJobById = async (req, res) => {
  try {
    const job = await Career.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }
    res.status(200).json({ success: true, job });
  } catch (error) {
    console.error("Error fetching job:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};



// Update a job vacancy by ID
exports.updateJobVacancy = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedJob = await Career.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedJob) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (error) {
    console.error("Error updating job:", error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};





// exports.applyForJob = async (req, res) => {
//   try {
//     const { firstName, lastName, email, phone, jobTitle, experience, message } = req.body;

//     if (!req.file) {
//       return res.status(400).json({ success: false, message: "Resume file is required" });
//     }

//     const newApplication = new CareerApplication({
//       firstName,
//       lastName,
//       email,
//       phone,
//       jobTitle,
//       experience,
//       message,
//       resume: req.file.path, // Save file path in DB
//     });

//     await newApplication.save();
//     res.status(201).json({ success: true, message: "Application submitted successfully!" });
//   } catch (error) {
//     console.error("Error submitting application:", error);
//     res.status(500).json({ success: false, message: "Server error. Please try again." });
//   }
// };


// ✅ Handle Job Applications (Apply Now Form)
exports.applyForJob = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, jobTitle, experience, message } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Resume file is required" });
    }

    // ✅ Extract only the relative path
    const resumePath = `/uploads/resumes/${req.file.filename}`;
    console.log("Resume Path Saved:", resumePath);

    const newApplication = new CareerApplication({
      firstName,
      lastName,
      email,
      phone,
      jobTitle,
      experience,
      message,
      // resume: resumePath,
      resume: `/uploads/resumes/${req.file.filename}`,


    });

    await newApplication.save();
    res.status(201).json({ success: true, message: "Application submitted successfully!" });
  } catch (error) {
    console.error("Error submitting application:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
};






// exports.getAllJobApplications = async (req, res) => {
//   try {
//     const { page = 1, limit = 10 } = req.query; 
//     const applications = await CareerApplication.find()
//       .limit(limit * 1)
//       .skip((page - 1) * limit)
//       .sort({ createdAt: -1 }); 

//     const totalApplications = await CareerApplication.countDocuments();

//     res.status(200).json({
//       success: true,
//       applications,
//       totalPages: Math.ceil(totalApplications / limit),
//     });
//   } catch (error) {
//     console.error("Error fetching job applications:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };


exports.getAllJobApplications = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;

    const searchRegex = new RegExp(search, "i"); // case-insensitive

    const filter = {
      $or: [
        { firstName: searchRegex },
        { lastName: searchRegex },
        { email: searchRegex },
        { jobTitle: searchRegex },
      ],
    };

    const applications = await CareerApplication.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const totalApplications = await CareerApplication.countDocuments(filter);

    res.status(200).json({
      success: true,
      applications,
      totalPages: Math.ceil(totalApplications / limit),
    });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



exports.deleteJobApplication = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Deleting application:", id);

    // const deletedApp = await JobApplication.findByIdAndDelete(id);

    const deletedApp = await CareerApplication.findByIdAndDelete(id);


    if (!deletedApp) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting job application:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting application",
    });
  }
};

