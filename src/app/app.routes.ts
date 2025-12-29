import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './Login/login.component';
import { RoleComponent } from './role/role.component';
import { SaleComponent } from './sale/sale.component';
import { UserComponent } from './user/user.component';
import { AuthGuard } from './guards/auth-guard.guard';

export const routes: Routes = [
    { path:'', redirectTo:'login', pathMatch:'full' },
    {path:'login',component:LoginComponent},
{path:'dashboard',component:DashboardComponent,canActivate:[AuthGuard]},
{path:'sale',component:SaleComponent,canActivate:[AuthGuard]},
{path:'users',component:UserComponent,canActivate:[AuthGuard], data:{admin:true}},
{path:'roles',component:RoleComponent,canActivate:[AuthGuard], data:{admin:true}},
{path:'',redirectTo:'login',pathMatch:'full'}
];
