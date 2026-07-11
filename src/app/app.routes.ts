import { Routes } from '@angular/router';
import { PLPage } from '../Components/plpage/plpage';
import { PDPage } from '../Components/pdpage/pdpage';
import { UserInfo } from '../Components/user-info/user-info';
import { Categories } from '../Components/categories/categories';
import { Delas } from '../Components/delas/delas';
import { CartPage } from '../Components/cart/cart';

export const routes: Routes = [
    {
        path: '',
        component: PLPage,
        title: 'Home',
    },
    {
        path: 'products',
        component: PLPage,
        title: 'Product Catalog',
    },
    {
        path: 'products/:id',
        component: PDPage,
        title: 'Product Info',
    },
    {
        path: 'categories',
        component: Categories,
        title: 'Categories',
    },
    {
        path: 'cart',
        component: CartPage,
        title: 'Your Cart',
    },
    {
        path: 'user-info',
        component: UserInfo,
        title: 'User Information',
    },
    {
        path: 'delas',
        component: Delas,
    },
];
