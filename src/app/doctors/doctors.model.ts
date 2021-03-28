import { formatDate } from '@angular/common';
import { Department } from '../departments/department.model';
import { Title } from '../staff/title.model';
export class Doctors {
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

  constructor(doctors) {
    {
      this.id = doctors.id || null
      this.image = doctors.image || 'assets/images/user/user1.jpg';
      this.name = doctors.name || '';
      this.email = doctors.email || '';
      this.creationDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.specialization = doctors.specialization || '';
      this.phone = doctors.phone || '';
      this.departmentId = doctors.departmentId || null;
      this.department = doctors.department || null;
      this.degree =  doctors.degree || '';
      this.address =  doctors.address || '';
      this.active = doctors.active || true;
      this.gender = doctors.gender || '';
      this.birthday =  formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.education = doctors.education || '';
      this.description = doctors.description || '';
      this.experience = doctors.experience || '';
      this.userName = doctors.userName || '';
      this.password = doctors.password || '';
      this.creatorId = doctors.creatorId || null;
      this.modifierId = doctors.modifierId || null;
      this.companyId = doctors.companyId || null;
      this.titleId = doctors.titleId || null;
      this.title = doctors.title || null;
    }
  }

}
