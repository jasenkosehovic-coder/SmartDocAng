import { formatDate } from '@angular/common';
export class Room {
  id: number;
  companyId: number;
  roomType: string;
  roomTypeBS: string;
  roomTypeEN: string;
  roomNumber: string;
  floor: number;
  capacity: number;
  available: boolean;
  phone: string;
  description: string;
  creatorId: number;
  modifierId: number;

  constructor(room) {
    {
      this.id = room.id || null;
      this.companyId = room.companyId || null;
      this.roomType = room.roomType || '';
      this.roomTypeBS = room.roomTypeBS || '';
      this.roomTypeEN = room.roomTypeEN || '';
      this.roomNumber = room.roomNumber || '';
      this.floor = room.floor || null;
      this.capacity = room.capacitiy || null;
      this.available = room.available || true;
      this.phone = room.phone || '';
      this.description = room.description || '';
      this.creatorId = room.creatorId || null;
      this.modifierId = room.modifierId || null;
    }
  }

}
