import { Component } from "@angular/core";
import { RoleService } from "../services/role.service";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgSelectModule } from "@ng-select/ng-select";

@Component({selector:'app-roles',templateUrl:'./role.component.html',standalone:true,imports: [CommonModule, 
    FormsModule,          // 🔥 REQUIRED FOR ngModel
    NgSelectModule ]})
export class RoleComponent{
 roles:any[]=[]; model:any={};

 constructor(private api:RoleService){}

 ngOnInit(){ this.load(); }

 load(){ this.api.list().subscribe(r=>this.roles=r); }

 save(){
  this.api.save(this.model).subscribe(()=>{
    this.model={}; this.load();
  });
 }
}
