import multer from "multer";

const storageConfig = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === "profilePic") {
            cb(null, './uploads/profilePic');

        } else if (file.fieldname === "airlineLogo") {
            cb(null, './uploads/companyLogo');

        } else {
            cb(new Error("Invalid file field"), false);
        }
  },
  filename: function (req, file, cb) {
    const name = Date.now() + '-' + file.originalname;
    cb(null, name);
  }
});

export const upload = multer({
  storage: storageConfig,
});