interface Employee {
  id: number;
  name: string;
  salary: number;
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Shreya",
    salary: 50000,
  },
  {
    id: 2,
    name: "Rahul",
    salary: 60000,
  },
];

function calculateTotalSalary(
  employees: Employee[],
): number {
  return employees.reduce(
    (total, employee) => total + employee.salary,
    0,
  );
}

const totalSalary = calculateTotalSalary(employees);

console.log("Total salary:", totalSalary);