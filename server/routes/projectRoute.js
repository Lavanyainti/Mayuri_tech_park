const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploads");
const { addProject, getProjects, getProjectById, getProjectsByStatus, updateProject, deleteProject } = require("../controller/projectController");

router.post(
  "/add",
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "brochure", maxCount: 1 },
    { name: "floorPlan", maxCount: 1 },
    { name: "heroImage", maxCount: 1 }, 
  ]),
  addProject
);

router.get("/getProjects", getProjects);
router.get("/getProjectByID/:id", getProjectById);
router.get('/getProjectsByStatus',getProjectsByStatus)

router.put("/updateProject/:id", upload.fields([
  { name: "heroImage", maxCount: 1 },
  { name: "images", maxCount: 10 },
  { name: "brochure", maxCount: 1 },
  { name: "floorPlan", maxCount: 1 }
]), updateProject);

router.delete("/deleteProject/:id", deleteProject);

module.exports = router;