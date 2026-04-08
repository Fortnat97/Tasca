import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
    {
        path: 'login',
        loadComponent: () =>
            import('./login/login.page').then((m) => m.LoginPage),
    },

    {
        path: '',
        loadComponent: () =>
            import('./tabs/tabs.page').then((m) => m.TabsPage),
        children: [
            {
                path: 'home',
                loadComponent: () =>
                    import('./home/home.page').then((m) => m.HomePage),
            },
            {
                path: 'transactions',
                loadComponent: () =>
                    import('./transactions/transactions.page').then(
                        (m) => m.TransactionsPage
                    ),
            },
            {
                path: 'charts',
                loadComponent: () =>
                    import('./charts/charts.page').then((m) => m.ChartsPage),
            },
            {
                path: 'settings',
                loadComponent: () =>
                    import('./settings/settings.page').then(
                        (m) => m.SettingsPage
                    ),
            },
            {
                path: 'add-transaction',
                loadComponent: () =>
                    import('./add-transaction/add-transaction.page').then(
                        (m) => m.AddTransactionPage
                    ),
            },
            {
                path: '',
                redirectTo: 'home',
                pathMatch: 'full',
            },
        ],
    },

    // fallback
    {
        path: '**',
        redirectTo: 'login',
    },
];