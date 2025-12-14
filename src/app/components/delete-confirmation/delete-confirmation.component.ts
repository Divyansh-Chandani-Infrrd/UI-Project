import { Component, OnInit } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';
import { Employee } from 'src/app/models/employee.model';

@Component({
  selector: 'app-delete-confirmation',
  templateUrl: './delete-confirmation.component.html',
  styleUrls: ['./delete-confirmation.component.css']
})
export class DeleteConfirmationComponent implements OnInit {

  constructor(private employeeService: EmployeeService) { }

  confirmDelete(){
    const selectedEmployee: Employee | null = this.employeeService.getSelectedEmployee();
    if(selectedEmployee){
      this.employeeService.deleteEmployee(selectedEmployee.id);
    }
    this.employeeService.closeDeleteConfirmation();
  }

  cancel(){
    this.employeeService.closeDeleteConfirmation();
  }

  ngOnInit(): void {
  }

}
