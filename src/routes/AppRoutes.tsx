import { Route } from 'react-router';
import { Routes } from 'react-router';
import { QuotePage } from '../components/pages/QuotePage';
import { PlanPage } from '../components/pages/PlanPage';
import { ResumePage } from '../components/pages/ResumePage';

const routes = [
    { path: '/', element: <QuotePage /> },
    { path: '/planes', element: <PlanPage /> },
    { path: '/resumen', element: <ResumePage /> },
    { path: '*', element: <QuotePage /> },
];

export const AppRoutes = () => (
    <Routes>
        {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
        ))}
    </Routes>
);
