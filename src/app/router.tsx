import { Suspense, lazy } from 'react'
import type { ReactNode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { CustomerProtectedRoute } from '@/components/common/CustomerProtectedRoute'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { RouteErrorBoundary } from '@/components/common/RouteErrorBoundary'
import { Loader } from '@/components/ui'
import { AdminLayout } from '@/layouts/AdminLayout'
import { StoreLayout } from '@/layouts/StoreLayout'

const HomePage = lazy(() => import('@/pages/store/HomePage'))
const DealsPage = lazy(() => import('@/pages/store/DealsPage'))
const CategoryPage = lazy(() => import('@/pages/store/CategoryPage'))
const SearchPage = lazy(() => import('@/pages/store/SearchPage'))
const ShopPage = lazy(() => import('@/pages/store/ShopPage'))
const ProductDetailsPage = lazy(() => import('@/pages/store/ProductDetailsPage'))
const CartPage = lazy(() => import('@/pages/store/CartPage'))
const CheckoutPage = lazy(() => import('@/pages/store/CheckoutPage'))
const MorePage = lazy(() => import('@/pages/store/MorePage'))
const ServiceInfoPage = lazy(() => import('@/pages/store/ServiceInfoPage'))
const WishlistPage = lazy(() => import('@/pages/store/WishlistPage'))
const ProfilePage = lazy(() => import('@/pages/store/account/ProfilePage'))
const AccountPlaceholderPage = lazy(
  () => import('@/pages/store/account/AccountPlaceholderPage')
)
const LoginPage = lazy(() => import('@/pages/store/LoginPage'))
const NotFoundPage = lazy(() => import('@/pages/store/NotFoundPage'))

const AdminDashboardPage = lazy(() => import('@/pages/admin/AdminDashboardPage'))
const AdminProductsPage = lazy(() => import('@/pages/admin/AdminProductsPage'))
const AdminOrdersPage = lazy(() => import('@/pages/admin/AdminOrdersPage'))
const AdminCustomersPage = lazy(() => import('@/pages/admin/AdminCustomersPage'))
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage'))

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<Loader fullScreen />}>{element}</Suspense>
}

const router = createBrowserRouter([
  {
    element: <StoreLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'deals', element: withSuspense(<DealsPage />) },
      { path: 'category/:slug', element: withSuspense(<CategoryPage />) },
      { path: 'search', element: withSuspense(<SearchPage />) },
      { path: 'shop', element: withSuspense(<ShopPage />) },
      { path: 'products/:slug', element: withSuspense(<ProductDetailsPage />) },
      { path: 'product/:id', element: withSuspense(<ProductDetailsPage />) },
      { path: 'cart', element: withSuspense(<CartPage />) },
      { path: 'checkout', element: withSuspense(<CheckoutPage />) },
      { path: 'more', element: withSuspense(<MorePage />) },
      { path: 'wishlist', element: withSuspense(<WishlistPage />) },
      { path: 'help/:topic', element: withSuspense(<ServiceInfoPage />) },
      { path: 'info/:topic', element: withSuspense(<ServiceInfoPage />) },
      {
        path: 'account',
        element: <CustomerProtectedRoute />,
        children: [
          { path: 'profile', element: withSuspense(<ProfilePage />) },
          {
            path: 'orders',
            element: withSuspense(<AccountPlaceholderPage section="orders" />),
          },
          {
            path: 'coupons',
            element: withSuspense(<AccountPlaceholderPage section="coupons" />),
          },
          {
            path: 'supercoin',
            element: withSuspense(<AccountPlaceholderPage section="supercoin" />),
          },
          {
            path: 'plus-zone',
            element: withSuspense(<AccountPlaceholderPage section="plus-zone" />),
          },
          {
            path: 'payments',
            element: withSuspense(<AccountPlaceholderPage section="payments" />),
          },
          {
            path: 'addresses',
            element: withSuspense(<AccountPlaceholderPage section="addresses" />),
          },
          {
            path: 'gift-cards',
            element: withSuspense(<AccountPlaceholderPage section="gift-cards" />),
          },
          {
            path: 'notifications',
            element: withSuspense(<AccountPlaceholderPage section="notifications" />),
          },
          {
            path: 'pan-card',
            element: withSuspense(<AccountPlaceholderPage section="pan-card" />),
          },
          {
            path: 'upi',
            element: withSuspense(<AccountPlaceholderPage section="upi" />),
          },
          {
            path: 'reviews',
            element: withSuspense(<AccountPlaceholderPage section="reviews" />),
          },
          { path: ':topic', element: withSuspense(<ServiceInfoPage />) },
        ],
      },
      { path: 'login', element: withSuspense(<LoginPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    path: 'admin',
    element: <ProtectedRoute />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: withSuspense(<AdminDashboardPage />) },
          { path: 'products', element: withSuspense(<AdminProductsPage />) },
          { path: 'orders', element: withSuspense(<AdminOrdersPage />) },
          { path: 'customers', element: withSuspense(<AdminCustomersPage />) },
          { path: 'settings', element: withSuspense(<AdminSettingsPage />) },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
