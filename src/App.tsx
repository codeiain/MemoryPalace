import React from 'react';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactHashRouter } from '@ionic/react-router';
import { Route, Routes, Navigate, useParams } from 'react-router-dom';
import '@ionic/react/css/core.css';

import PalaceListPage from './presentation/pages/PalaceListPage';
import PalaceDetailPage from './presentation/pages/PalaceDetailPage';
import WalkthroughPage from './presentation/pages/WalkthroughPage';
import TestModePage from './presentation/pages/TestModePage';

/* Wrappers to extract params */
const PalaceDetailPageWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  if (!id) return <div>Invalid palace</div>;
  return <PalaceDetailPage palaceId={id} />;
};

const WalkthroughPageWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  if (!id) return <div>Invalid palace</div>;
  return <WalkthroughPage palaceId={id} />;
};

const TestModePageWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  if (!id) return <div>Invalid palace</div>;
  return <TestModePage palaceId={id} />;
};

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactHashRouter>
        <Routes>
          {/* Default redirect */}
          <Route index element={<Navigate to="/palaces" replace />} />

          {/* List of all palaces */}
          <Route path="/palaces" element={<PalaceListPage />} />

          {/* Palace details */}
          <Route path="/palaces/:id" element={<PalaceDetailPageWrapper />} />

          {/* Walkthrough mode */}
          <Route path="/palaces/:id/walkthrough" element={<WalkthroughPageWrapper />} />

          {/* Test mode */}
          <Route path="/palaces/:id/test" element={<TestModePageWrapper />} />
        </Routes>
      </IonReactHashRouter>
    </IonApp>
  );
};

export default App;