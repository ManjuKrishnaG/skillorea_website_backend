const express = require("express");
const {
  subscribeNewsletter,
  getSubscribers,
  deleteSubscriber,
} = require("../controllers/newsletterController");

const router = express.Router();

router.post("/subscribe", subscribeNewsletter);   
router.get("/", getSubscribers);                  
router.delete("/:id", deleteSubscriber);          

module.exports = router;
