import { Routes } from '@angular/router';
import { PLPage } from '../Components/plpage/plpage';
import { PDPage } from '../Components/pdpage/pdpage';

export const routes: Routes = [
    {
        path: "plp",
        component: PLPage,
        title: "Product Catalog"
    }, {
        path: "pdp/:id",
        component: PDPage,
        title: "Product Info"
    }
];
