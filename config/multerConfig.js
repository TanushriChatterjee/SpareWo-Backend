const multer = require("multer");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: async (req, file, cb) => {
    const originalFilename = file.originalname;
    const destinationPath = "uploads/";
    const filePath = destinationPath + originalFilename;

    try {
      const stats = await fs.promises.stat(filePath);

      if (stats.isFile()) {
        await fs.promises.unlink(filePath);
        const newFilename = originalFilename.replace(/\s/g, "_");
        cb(null, newFilename);
        return;
      } else {
      }
    } catch (err) {}
    const newFilename = Date.now() + "-" + originalFilename.replace(/\s/g, "_");
    cb(null, newFilename);
  },
});

const upload = multer({ storage: storage });

module.exports = upload;