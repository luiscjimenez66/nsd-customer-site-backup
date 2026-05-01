import { Routes } from '@angular/router';
import { Layout } from './shared/components/layouts/layout/layout';

export const appRoutes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full',
            },
            {
                path: '',
                loadChildren: () => import('./pages/pages.module').then((m) => m.PagesModule),
            }
        ]
    }
];