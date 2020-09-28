import { formatDate } from '@angular/common';
export class Doctors {
  id: number;
  slika: Blob;
  imePrezime: string;
  mail: string;
  vrijemeKreiranja: string;
  specijalizacija: string;
  telefon: string;
  odjel: string;
  departmentBS: string;
  departmentEN: string;
  diploma: string;
  adresa: string;
  aktivan: boolean;
  pol: string;
  rodjendan: string;
  edukacija: string;
  opis: string;
  iskustvo: string;
  korisnickoIme: string;
  lozinka: string;
  kreatorID: number;
  modifikatorID: number;
  
  constructor(doctors) {
    {
      this.id = doctors.id || null
      this.slika = doctors.slika || 'assets/images/user/user1.jpg';
      this.imePrezime = doctors.imePrezime || '';
      this.mail = doctors.mail || '';
      this.vrijemeKreiranja = formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.specijalizacija = doctors.specijalizacija || '';
      this.telefon = doctors.telefon || '';
      this.odjel = doctors.odjel || '';
      this.departmentBS = doctors.departmentBS || '';
      this.departmentEN = doctors.departmentEN || '';
      this.diploma =  doctors.diploma || '';
      this.adresa =  doctors.adresa || '';
      this.aktivan = doctors.active || true;
      this.pol = doctors.pol || '';
      this.rodjendan =  formatDate(null, 'dd-MM-yyyy', 'en') || null;
      this.edukacija = doctors.edukacija || '';
      this.opis = doctors.opis || '';
      this.iskustvo = doctors.iskustvo || '';
      this.korisnickoIme = doctors.korisnickoIme || '';
      this.lozinka = doctors.lozinka || '';
      this.kreatorID = doctors.kreatorID || null
      this.modifikatorID = doctors.modifikatorID || null
    }
  }

}
