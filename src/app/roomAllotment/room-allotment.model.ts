import { formatDate } from '@angular/common';
import { Patient } from '../patient/patient.model';
import { Room } from '../room/room.model';
export class RoomAllotment {
    id: number;
    companyId: number;
    patient: Patient;
    room: Room;
    admitDate: string;
    dischargeDate: string;
    creatorId: number;
    modifierId: number;

    constructor(roomAllotment) {
      {
        this.id = roomAllotment.id || null;
        this.companyId = roomAllotment.companyId || null;
        this.patient = roomAllotment.patient || null;
        this.room = roomAllotment.room || null;
        this.admitDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.dischargeDate = formatDate(null, 'dd-MM-yyyy', 'en') || null;
        this.creatorId = roomAllotment.creatorId || null;
        this.modifierId = roomAllotment.modifierId || null;
      }
    }

  }
  