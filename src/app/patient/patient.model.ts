import { formatDate } from '@angular/common';

export class Patient {
    id: number;
    name: string;
    email: string;
    creationDate: string;
    phone: string;
    ssn: string;
    contryId: number;
    city: string;
    address: string;
    gender: string;
    birthday: string;
    age: number;
    title: string;
    status: string;
    bloodGroup: string;
    married: boolean;
    creatorId: number;
    modifierId: number;
    companyId: number;
    
    constructor(patient) {
        this.id = patient.id || null
        this.name = patient.name || '';
        this.email = patient.email || '';
        this.creationDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.phone = patient.phone || '';
        this.ssn =  patient.ssn || '';
        this.contryId = patient.contryId || null;
        this.city = patient.city || '';
        this.address =  patient.address || '';
        this.gender = patient.gender || '';
        this.birthday =  formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.title = patient.title || '';
        this.status = patient.status || '';
        this.bloodGroup = patient.bloodGroup || '';
        this.married = patient.married || null;
        this.creatorId = patient.creatorId || null;
        this.modifierId = patient.modifierId || null;
        this.companyId = patient.companyId || null;
    }
}
