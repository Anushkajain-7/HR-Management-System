export interface SalaryComponents {
  basic: number;
  hra: number;
  specialAllowance: number;
  gross: number;
  employeePf: number;
  employerPf: number;
  employeeEsi: number;
  employerEsi: number;
  professionalTax: number;
  tds: number;
  totalDeductions: number;
  netSalary: number;
}

export const calculatePayroll = (grossSalary: number): SalaryComponents => {
  // Typical Indian Structure: Basic is 50% of Gross
  const basic = Math.round(grossSalary * 0.5);

  // HRA is 50% of Basic (Metro) or 40% (Non-metro). Using 40% as conservative default.
  const hra = Math.round(basic * 0.4);

  // Special Allowance is the remainder
  const otherDeductionsSoFar = basic + hra;
  const specialAllowance = grossSalary - otherDeductionsSoFar;

  // PF: 12% of Basic.
  const employeePf = Math.round(basic * 0.12);
  const employerPf = Math.round(basic * 0.12);

  // ESI: 0.75% of Gross if Gross <= 21000
  let employeeEsi = 0;
  let employerEsi = 0;
  if (grossSalary <= 21000) {
    employeeEsi = Math.ceil(grossSalary * 0.0075);
    employerEsi = Math.ceil(grossSalary * 0.0325);
  }

  // Professional Tax: Simplified slab (Karnataka/Maharashtra style)
  let professionalTax = 0;
  if (grossSalary > 25000) {
    professionalTax = 200;
  } else if (grossSalary > 15000) {
    professionalTax = 150;
  }

  // TDS Calculation (Simplified for monthly)
  // Standard deduction of 50,000/year = 4166/month
  const taxableIncome = Math.max(0, grossSalary - 4166 - employeePf - professionalTax);
  let tds = 0;
  // Based on monthly equivalent of 5L exemption (simplified)
  if (taxableIncome > 100000) { // Monthly 1L = 12L/year
    tds = Math.round(taxableIncome * 0.15); // Rough average
  } else if (taxableIncome > 60000) {
    tds = Math.round(taxableIncome * 0.1);
  } else if (taxableIncome > 40000) {
    tds = Math.round(taxableIncome * 0.05);
  }

  const totalDeductions = employeePf + employeeEsi + professionalTax + tds;
  const netSalary = grossSalary - totalDeductions;

  return {
    basic,
    hra,
    specialAllowance,
    gross: grossSalary,
    employeePf,
    employerPf,
    employeeEsi,
    employerEsi,
    professionalTax,
    tds,
    totalDeductions,
    netSalary,
  };
};

export const formatINR = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
