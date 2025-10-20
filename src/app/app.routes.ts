import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch: "full" },
    {path: "dashboard", component: DashboardComponent },
    {path: "login", component: LoginComponent }
];
