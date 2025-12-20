const express=require('express');
const router=express.Router();
const{ addNewStudent, getAllStudnet, getSingleStudent, updateStudent, deleteStudent }=require('../controllers/studentController');

router.post('/add',addNewStudent)
router.get('/get',getAllStudnet)
router.get('/get/:id',getSingleStudent)
router.put('/update/:id',updateStudent)
router.delete('/delete/:id',deleteStudent)




module.exports=router