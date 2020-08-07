import { formatDate } from '@angular/common';
export class Doctors {
  id: number;
  img: Blob;
  name: string;
  email: string;
  date: string;
  specialization: string;
  mobile: string;
  department: string;
  degree: string;
  departmentBS: string;
  departmentEN: string;
  address: string;
  active: boolean;
  gender: string;
  birth: string;
  education: string;
  about: string;
  expiriance: string;

  constructor(doctors) {
    {
      this.id = doctors.id || null
      this.img = doctors.avatar || 'assets/images/user/user1.jpg';
      this.name = doctors.name || '';
      this.email = doctors.email || '';
      this.date = formatDate(new Date(), 'dd-MM-yyyy', 'en') || '';
      this.specialization = doctors.specialization || '';
      this.mobile = doctors.mobile || '';
      this.department = doctors.department || '';
      this.departmentBS = doctors.departmentBS || '';
      this.departmentEN = doctors.departmentEN || '';
      this.active = doctors.active || true;
      this.gender = doctors.gender || '';
      this.birth =  formatDate(doctors.birth, 'dd-MM-yyyy', 'en') || '';
      this.education = doctors.education || '';
      this.about = doctors.about || '';
      this.expiriance = doctors.expiriance || '';

    }
  }

}
