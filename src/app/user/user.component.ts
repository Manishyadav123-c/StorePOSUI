import { Component } from "@angular/core";
import { RoleService } from "../services/role.service";
import { UserService } from "../services/user.service";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterOutlet } from "@angular/router";
import { NgSelectModule } from "@ng-select/ng-select";

@Component({ selector: 'app-users', templateUrl: './user.component.html' ,standalone:true,imports: [CommonModule,  
    FormsModule,          // 🔥 REQUIRED FOR ngModel
    NgSelectModule ]})
export class UserComponent{
 users:any[]=[]; roles:any[]=[];
 model:any={};

 constructor(private api:UserService, private roleApi:RoleService){}

 ngOnInit(){
  this.load();
  this.roleApi.list().subscribe(r=>this.roles=r);
 }

 load(){ this.api.list().subscribe(r=>this.users=r); }

 save(){
  this.api.save(this.model).subscribe(()=>{
    this.model={}; this.load();
  });
 }
}
