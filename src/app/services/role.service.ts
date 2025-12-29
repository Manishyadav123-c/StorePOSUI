import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({providedIn:'root'})
export class RoleService{
 api='http://localhost:5102/api/roles';

 constructor(private http:HttpClient){}

 list(){ return this.http.get<any[]>(this.api); }
 save(data:any){ return this.http.post(this.api,data); }
}
