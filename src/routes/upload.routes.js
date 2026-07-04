const express = require("express");
const router = express.Router();

const { uploadLocalMiddleware, uploadCloudMiddleware } = require("../middlewares/upload.middleware");
const { uploadLocal, uploadCloud } = require("../controllers/upload.controller");

router.post("/local", uploadLocalMiddleware.single("file"), uploadLocal);

router.post("/cloud", uploadCloudMiddleware.single("file"), uploadCloud);

module.exports = router;