const db = require("../config/db");
const multer = require("multer");
const path = require("path");

//Multer configuration for photo upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); //folder to save uploaded files.
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, //2MB max size of photo
  fileFilter: fileFilter,
});

//API for create employee
exports.createEmployee = [
  upload.single("photo"), //photo is the key from frontend
  async (req, res) => {
    try {
      const {
        firstName,
        lastName,
        email,
        mobile,
        password,
        age,
        gender,
        department,
        interests,
        birthDate,
        skills,
      } = req.body;

      const photo = req.file ? req.file.filename : null;

      const query = `INSERT INTO employee 
        (firstName, lastName, email, mobile, password, age, gender, department, interests, birthDate, skills, photo) 
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`;

      const [result] = await db.query(query, [
        firstName,
        lastName,
        email,
        mobile,
        password,
        age,
        gender,
        department,
        interests,
        birthDate,
        skills,
        photo,
      ]);

      res.status(200).json({
        id: result.insertId,
        firstName,
        lastName,
        email,
        mobile,
        password,
        age,
        gender,
        department,
        interests,
        birthDate,
        skills,
        photo,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
];

//To get all employees
exports.getEmployees = async (req, res) => {
  const query = `SELECT * FROM employee`;

  try {
    const [rows] = await db.query(query);
    res.status(200).json(rows);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//To get details of employee using id
exports.getEmployeeById = async (req, res) => {
  const id = req.params.id;
  const query = `SELECT * FROM employee WHERE id = ?`;

  try {
    const [rows] = await db.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Employee Not Found." });
    }

    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//API for to update details of employee
exports.updateEmployee = [
  upload.single("photo"), //to update photo if uploaded
  async (req, res) => {
    const id = req.params.id;
    try {
      const {
        firstName,
        lastName,
        email,
        mobile,
        password,
        age,
        gender,
        department,
        interests,
        birthDate,
        skills,
      } = req.body;

      const photo = req.file ? req.file.filename : req.body.photo; // use existing if no new file

      const query = `UPDATE employee
        SET firstName = ?, lastName = ?, email = ?, mobile = ?, password = ?, age = ?, gender = ?, department = ?, interests = ?, birthDate = ?, skills = ?, photo = ?
        WHERE id = ?`;

      const [result] = await db.query(query, [
        firstName,
        lastName,
        email,
        mobile,
        password,
        age,
        gender,
        department,
        interests,
        birthDate,
        skills,
        photo,
        id,
      ]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Employee Not Found" });
      }

      res.status(200).json({ message: "Employee Updated Successfully." });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
];

//API To delete employee

exports.deleteEmployee = async (req, res) => {
  const id = req.params.id;

  const query = `DELETE FROM employee WHERE id = ?`;

  try {
    const [result] = await db.query(query, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Employee Not Found." });
    }

    res.status(200).json({ message: "Employee Deleted Successfully." });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
