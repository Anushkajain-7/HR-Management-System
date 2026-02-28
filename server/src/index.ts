import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('HRMS India API is running...');
});

// Employee Routes
app.get('/api/employees', async (req, res) => {
    try {
        const employees = await prisma.employee.findMany();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch employees' });
    }
});

app.post('/api/employees', async (req, res) => {
    try {
        const employee = await prisma.employee.create({
            data: req.body
        });
        res.status(201).json(employee);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create employee' });
    }
});

// Payroll Routes
app.get('/api/payroll', async (req, res) => {
    try {
        const payrolls = await prisma.payroll.findMany({
            include: { employee: true }
        });
        res.json(payrolls);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch payroll' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
