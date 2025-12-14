import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model'
import { EmployeeService } from '../../services/employee.service'

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];
  searchTerm: string = '';

  constructor(private employeeService: EmployeeService) { }

   ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
  }

   filteredEmployees() : Employee[] {
    return this.employees.filter
    (emp=>emp.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
   }

   openAddEmployee(){
    this.employeeService.setSelectedEmployee(null);
    this.employeeService.openForm('add');
   }

   openEdit(emp: Employee){
    this.employeeService.setSelectedEmployee(emp);
    this.employeeService.openForm('edit', emp);
   }

   openDelete(emp: Employee){
    this.employeeService.setSelectedEmployee(emp)
    this.employeeService.openDeleteConfirmation(emp);
   }

   openView(emp: Employee) {
    this.employeeService.setSelectedEmployee(emp);
    this.employeeService.openForm('view', emp);
}
    clearSearch(){
      this.searchTerm = '';
    }
}
