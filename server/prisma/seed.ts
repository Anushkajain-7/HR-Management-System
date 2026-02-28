import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    // Clear existing data
    await prisma.payroll.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.leave.deleteMany();
    await prisma.user.deleteMany();
    await prisma.employee.deleteMany();

    console.log('Seeding employees...');
    const arjun = await prisma.employee.create({
        data: {
            employeeId: 'EMP001',
            firstName: 'Arjun',
            lastName: 'Mehta',
            email: 'arjun@example.com',
            phone: '9876543210',
            pan: 'ABCDE1234F',
            aadhaar: '123456789012',
            uan: '100012345678',
            esic: '1122334455',
            department: 'Engineering',
            designation: 'Senior Developer',
            joiningDate: new Date('2023-05-15'),
            basicSalary: 80000,
            bankName: 'HDFC Bank',
            accountNo: '50100123456789',
            ifsc: 'HDFC0001234',
        }
    });

    const priya = await prisma.employee.create({
        data: {
            employeeId: 'EMP002',
            firstName: 'Priya',
            lastName: 'Sharma',
            email: 'priya@example.com',
            phone: '9876543211',
            pan: 'BCDEF2345G',
            aadhaar: '234567890123',
            uan: '100023456789',
            esic: '2233445566',
            department: 'Human Resources',
            designation: 'HR Specialist',
            joiningDate: new Date('2024-01-10'),
            basicSalary: 60000,
            bankName: 'ICICI Bank',
            accountNo: '000123456789',
            ifsc: 'ICIC0000001',
        }
    });

    console.log('Seeding users...');
    await prisma.user.create({
        data: {
            email: 'admin@hrms.com',
            password: 'password123', // In real app, bcrypt this
            role: 'SUPER_ADMIN',
        }
    });

    console.log('Seeding payroll...');
    await prisma.payroll.create({
        data: {
            employeeId: arjun.id,
            month: 1,
            year: 2026,
            basic: 40000,
            hra: 16000,
            specialAllowance: 24000,
            bonus: 5000,
            pf: 4800,
            esi: 0,
            pt: 200,
            tds: 8500,
            netSalary: 66500,
            status: 'PAID'
        }
    });

    console.log('Seed completed successfully.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
