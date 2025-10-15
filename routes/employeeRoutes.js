const express=require('express');
const router=express.Router();
const employeeController=require('../controllers/employeeControllers');

router.post('/createEmployee',employeeController.createEmployee);
router.get('/getAllEmployees',employeeController.getEmployees);
router.get('/getEmployeeById/:id',employeeController.getEmployeeById);
router.put('/updateEmployee/:id',employeeController.updateEmployee);
router.delete('/deleteEmployee/:id',employeeController.deleteEmployee);

module.exports=router;