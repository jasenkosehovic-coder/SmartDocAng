import { formatDate } from '@angular/common';
import { RoomType } from './room-type.model';
export class Room {
  id: number;
  companyId: number;
  roomType: string;
  type: RoomType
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
      this.type = room.type || null;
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
