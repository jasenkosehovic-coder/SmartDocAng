import { formatDate } from '@angular/common';
import { Department } from '../departments/department.model';
import { Title } from './title.model';

export class Staff {

  id: number;
  image: Blob;
  name: string;
  email: string;
  creationDate: string;
  specialization: string;
  phone: string;
  departmentId: string;
  department: Department;
  degree: string;
  address: string;
  active: boolean;
  doctor: boolean;
  admin: boolean;
  gender: string;
  birthday: string;
  education: string;
  description: string;
  experience: string;
  userName: string;
  password: string;
  creatorId: number;
  modifierId: number;
  companyId: number;
  titleId: number;
  title: Title;

  constructor(staff) {
    {
      this.id = staff.id || null
      this.image = staff.image || 'assets/images/user/user1.jpg';
      this.name = staff.name || '';
      this.email = staff.email || '';
      this.creationDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.specialization = staff.specialization || '';
      this.phone = staff.phone || '';
      this.departmentId = staff.departmentId || null;
      this.department = staff.department || null
      this.degree =  staff.degree || '';
      this.address =  staff.address || '';
      this.active = staff.active || true;
      this.doctor = staff.doctor || false;
      this.admin = staff.admin || false;
      this.gender = staff.gender || '';
      this.birthday =  formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.education = staff.education || '';
      this.description = staff.description || '';
      this.experience = staff.experience || '';
      this.userName = staff.userName || '';
      this.password = staff.password || '';
      this.creatorId = staff.creatorId || null;
      this.modifierId = staff.modifierId || null;
      this.companyId = staff.companyId || null;
      this.titleId = staff.titleId || null;
      this.title = staff.title || null;
    }
  }
}