import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable()
export class SharedService {

    jezik = 'BOS';

    odabraniJezik: BehaviorSubject<string>;

    constructor() {
        this.odabraniJezik = new BehaviorSubject(this.jezik);
    }

    promijeniJezik(jezik) {
        this.odabraniJezik.next(jezik);
    }

}