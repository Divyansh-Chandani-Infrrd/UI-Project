import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    {
      id: 1,
      name: "Sameer Vaidya",
      company: "Infrrd",
      email: "sameervaidya@infrrd.ai",
      contact: '9123456780',
      designation: "Director",
      avatar: '../../../assets/Avatars/avatar-1.png' 
    },
    {
      id: 2,
      name: "Sivaguru Ravi",
      company: "Infrrd",
      email: "sivagururavi@infrrd.ai",
      contact: '9876543210',
      designation: "Technical Architect",
      avatar: '../../../assets/Avatars/avatar-3.png' 
    }
  ];

  private selectedEmployee: Employee | null = null;
  private formMode: 'add' | 'edit' | 'view' = 'add';
  private isFormOpen: boolean = false;
  private isDeletePopupOpen: boolean = false;

  private avatars: string[] = [
    '../../../assets/Avatars/avatar-1.png',
    '../../../assets/Avatars/avatar-2.png',
    '../../../assets/Avatars/avatar-3.png',
    '../../../assets/Avatars/avatar-4.png',
    '../../../assets/Avatars/avatar-5.png',
    '../../../assets/Avatars/avatar-6.png',
    '../../../assets/Avatars/avatar-7.png',
    '../../../assets/Avatars/avatar-8.png'
  ];

  constructor() { }

  private generateId(): number {
    return this.employees.length > 0 ? Math.max(...this.employees.map(e => e.id)) + 1 : 1;
  }

  private getRandomAvatar(): string {
    const randomIndex = Math.floor(Math.random() * this.avatars.length);
    return this.avatars[randomIndex]; 
  }

  getEmployees(): Employee[] {
    return this.employees;
  }

  addEmployee(emp: Employee) {
    const newEmployee: Employee = {
      ...emp,
      id: this.generateId(),
      avatar: this.getRandomAvatar()
    };

    this.employees.push(newEmployee);
  }

  updateEmployee(emp: Employee) {
    const index = this.employees.findIndex(e => e.id === emp.id);
    if (index !== -1) {
      this.employees[index] = emp;
    }
  }

  deleteEmployee(id: number) {
    const index = this.employees.findIndex(e => e.id === id);
    if (index !== -1) {
      this.employees.splice(index, 1);
    }
  }

  setSelectedEmployee(emp: Employee | null) {
    this.selectedEmployee = emp;
  }

  getSelectedEmployee(): Employee | null {
    return this.selectedEmployee;
  }

  openForm(mode: 'add' | 'edit' | 'view', emp?: Employee) {
    this.formMode = mode;
    this.isFormOpen = true;

    if (emp) {
      this.setSelectedEmployee(emp);
    } else {
      this.setSelectedEmployee(null);
    }
  }

  closeForm() {
    this.isFormOpen = false;
    this.formMode = 'add';
    this.setSelectedEmployee(null);
  }

  getFormMode(): 'add' | 'edit' | 'view' {
    return this.formMode;
  }

  isEmployeeFormOpen() {
    return this.isFormOpen;
  }

  openDeleteConfirmation(emp: Employee) {
    this.setSelectedEmployee(emp);
    this.isDeletePopupOpen = true;
  }

  closeDeleteConfirmation() {
    this.isDeletePopupOpen = false;
    this.setSelectedEmployee(null);
  }

  isDeleteConfirmationOpen() {
    return this.isDeletePopupOpen;
  }

}
