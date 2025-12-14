import { Component, OnInit } from '@angular/core';
import { Employee } from 'src/app/models/employee.model';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {

  employee: Employee = {
    id: 0,
    name: '',
    company: '',
    email: '',
    contact: '',
    designation: '',
    avatar: ''
  };

  mode: 'add' | 'edit' | 'view' = 'add';
  isReadOnly: boolean = false;

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    const selectedEmployee = this.employeeService.getSelectedEmployee();
    const formMode = this.employeeService.getFormMode();

    this.mode = formMode;
    this.isReadOnly = formMode === 'view';

    if((formMode === 'edit' || formMode === 'view') && selectedEmployee) {
      this.employee = {...selectedEmployee};
    }
  }

  onSubmit(){
    if(this.mode === 'add'){
      this.employeeService.addEmployee(this.employee)
    }

    if(this.mode === 'edit'){
      this.employeeService.updateEmployee(this.employee);
    }

    this.closeForm();
  }

  closeForm(){
    this.employeeService.closeForm();
  }

}
