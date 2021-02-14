import { formatDate } from '@angular/common';

export class Patient {
    id: number;
    name: string;
    email: string;
    creationDate: string;
    phone: string;
    ssn: string;
    countryId: number;
    countryBS: string;
    countryEN: string;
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
    diagnoses: string;
    
    constructor(patient) {
        this.id = patient.id || null
        this.name = patient.name || '';
        this.email = patient.email || '';
        this.creationDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.phone = patient.phone || '';
        this.ssn =  patient.ssn || '';
        this.countryId = patient.countryId || null;
        this.countryBS = patient.countryBS || '';
        this.countryEN = patient.countryEN || '';
        this.city = patient.city || '';
        this.address =  patient.address || '';
        this.gender = patient.gender || '';
        this.birthday =  formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.title = patient.title || '';
        this.status = patient.status || '';
        this.bloodGroup = patient.bloodGroup || '';
        this.married = patient.married || false;
        this.creatorId = patient.creatorId || null;
        this.modifierId = patient.modifierId || null;
        this.companyId = patient.companyId || null;
        this.diagnoses = patient.diagnoses || '';
    }
}