import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { PrivateRoute } from '@/routes/PrivateRoute';
import LoadingSpinner from '@/components/LoadingSpinner';

// Lazy Loading dos módulos
const Login = lazy(() => import('@/modules/auth/Login'));
const PetsList = lazy(() => import('@/modules/pets/PetsList'));
const PetDetails = lazy(() => import('@/modules/pets/PetDetails'));
const PetForm = lazy(() => import('@/modules/pets/PetForm'));
const TutorsList = lazy(() => import('@/modules/tutores/TutorsList'));
const TutorDetails = lazy(() => import('@/modules/tutores/TutorDetails'));
const TutorForm = lazy(() => import('@/modules/tutores/TutorForm'));

export function AppRoutes() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Navigate to="/pets" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Rotas protegidas - Pets */}
        <Route
          path="/pets"
          element={
            <PrivateRoute>
              <PetsList />
            </PrivateRoute>
          }
        />
        <Route
          path="/pets/novo"
          element={
            <PrivateRoute>
              <PetForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/pets/:id"
          element={
            <PrivateRoute>
              <PetDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/pets/:id/editar"
          element={
            <PrivateRoute>
              <PetForm />
            </PrivateRoute>
          }
        />
        
        {/* Rotas protegidas - Tutores */}
        <Route
          path="/tutores"
          element={
            <PrivateRoute>
              <TutorsList />
            </PrivateRoute>
          }
        />
        <Route
          path="/tutores/novo"
          element={
            <PrivateRoute>
              <TutorForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/tutores/:id"
          element={
            <PrivateRoute>
              <TutorDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/tutores/:id/editar"
          element={
            <PrivateRoute>
              <TutorForm />
            </PrivateRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}