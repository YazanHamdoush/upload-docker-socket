const uploadLocal = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    res.json({
      success: true,
      file: {
        filename: req.file.filename,
        path: req.file.path
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const uploadCloud = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded to cloud" });
    }
  
    res.json({
      success: true,
      file: {
        url: req.file.path, 
        public_id: req.file.filename
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { uploadLocal, uploadCloud };