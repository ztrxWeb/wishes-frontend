export const APP_ROUTE = {
    root: (path: string | "") => path,
    home: () => APP_ROUTE.root('/'),

    auth: {
        login: () => APP_ROUTE.root('/login'),
        register: () => APP_ROUTE.root('/register'),
    },
    wishes: {
        index: () => APP_ROUTE.root('/wishes'),
        show: (id: string) => APP_ROUTE.root('/wishes/' + id),
        create: () => APP_ROUTE.root('/wishes/create'),
        edit: (id: string) => APP_ROUTE.root('/wishes/edit/' + id),
    }
};