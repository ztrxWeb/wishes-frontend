import {BACKEND_URL} from "@/lib/constants";

export const API_ROUTE = {
    root: (url: string | "") => BACKEND_URL + url,

    auth: {
        register: ()  => API_ROUTE.root('/auth/register'),
        login: () => API_ROUTE.root('/auth/login'),
    },
    wishes: {
        index: () => API_ROUTE.root('/wishes'),
        show: (id: string | number) => API_ROUTE.root('/wishes/' + id),
        create: () => API_ROUTE.root('/wishes'),
        update: (id: string ) => API_ROUTE.root(`/wishes/${id}`),
        delete: (id: string | number) => API_ROUTE.root('/wishes/' + id),
    },
};