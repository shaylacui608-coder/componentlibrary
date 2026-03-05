import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './showcase/layout/Layout'
import { TokensPage } from './showcase/pages/TokensPage'
import { FormPage } from './showcase/pages/atoms/FormPage'
import { DocUploadPage } from './showcase/pages/atoms/DocUploadPage'
import { PhotoUploadPage } from './showcase/pages/atoms/PhotoUploadPage'
import { MapPage } from './showcase/pages/atoms/MapPage'
import { RowUnitPage } from './showcase/pages/atoms/RowUnitPage'
import { InfoUploadPage } from './showcase/pages/specific/InfoUploadPage'
import { StatusPage } from './showcase/pages/specific/StatusPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <TokensPage /> },
      { path: 'atoms/form', element: <FormPage /> },
      { path: 'atoms/doc-upload', element: <DocUploadPage /> },
      { path: 'atoms/photo-upload', element: <PhotoUploadPage /> },
      { path: 'atoms/map', element: <MapPage /> },
      { path: 'atoms/row', element: <RowUnitPage /> },
      { path: 'specific/upload', element: <InfoUploadPage /> },
      { path: 'specific/status', element: <StatusPage /> },
    ],
  },
])
