import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductManagementComponent } from './product-management/product-management.component';
import { CategoryManagementComponent } from './category-management/category-management.component';
import { ProductHomeComponent } from './product-home/product-home.component';
import { LoginComponent } from './login/login.component';
import { PageNotFoundComponent } from './page-not-found.component';
import { RoutedListComponent } from './routed/routed-list.component';
import { RoutedDetailsComponent } from './routed/routed-details.component';
import { RoutedDeleteComponent } from './routed/routed-delete.component';
import { RoutedUpdateComponent } from './routed/routed-update.component';
import { RoutedCreateComponent } from './routed/routed-create.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: 'home', component: HomeComponent},
    { path: 'product-manager', component: ProductManagementComponent},
    { path: 'category-manager', component: CategoryManagementComponent}, 
    { path: 'product-home', component: ProductHomeComponent}, 
    { path: 'login', component: LoginComponent},
    /* URL: http://localhost:4200/routed/list  */ 
    { 
        path: 'routed',
        canActivate:[authGuard],
        children:[
            {path:'list', component: RoutedListComponent},
            {path:'create', component: RoutedCreateComponent},
            {path:'update/:id', component: RoutedUpdateComponent},
            {path:'delete/:id', component: RoutedDeleteComponent},
            {path:':id', component: RoutedDetailsComponent},
            {path:'', redirectTo:'/routed/list', pathMatch:'full'}
        ]
    },
    { path: '', redirectTo:'/home', pathMatch:'full'}, 
    { path: '**', component: PageNotFoundComponent}
];
