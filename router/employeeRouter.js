const express = require('express'); 
const router = express.Router();
const Employee = require('../models/employee');

// Create an employee
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, position, salary } = req.body;
        if (!name || !email || !phone || !position || !salary) {
            return res.status(400).json({ msg: 'Please enter all fields' });
        }
        const newEmployee = new Employee({
            name,
            email,
            phone,
            position,
            salary
        });
        const savedEmployee = await newEmployee.save();
        res.json(savedEmployee);    
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all employees
router.get('/', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get employee by ID
router.get('/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ msg: 'Employee not found' });
        }
        res.json(employee);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Employee not found' });
        }
        res.status(500).send('Server Error');
    }
});

// Update employee by ID
router.put('/:id', async (req, res) => {
    const { name, email, phone, position, salary } = req.body;
    const employeeFields = {};
    if (name) employeeFields.name = name;
    if (email) employeeFields.email = email;
    if (phone) employeeFields.phone = phone;
    if (position) employeeFields.position = position;
    if (salary) employeeFields.salary = salary;

    try {
        let employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ msg: 'Employee not found' });
        }
        employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { $set: employeeFields },
            { new: true }
        );
        res.json(employee);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Delete employee by ID
router.delete('/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ msg: 'Employee not found' });
        }
        await Employee.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Employee removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Employee not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;

