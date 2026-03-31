import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButtons
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { Location } from '../../domain/models/Location';
import { PalaceService } from '../../application/services/PalaceService';
import { LocationService } from '../../application/services/LocationService';
import { PalaceStorage } from '../../infrastructure/storage/PalaceStorage';

const storage = new PalaceStorage();
const palaceService = new PalaceService(storage);
const locationService = new LocationService(palaceService);

type Props = {
  palaceId: string;
};

const WalkthroughPage: React.FC<Props> = ({ palaceId }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [index, setIndex] = useState(0);
  const [showItems, setShowItems] = useState(false);
  const navigate = useNavigate(); // <-- useNavigate for back navigation

  useEffect(() => {
    setLocations(locationService.getLocations(palaceId));
    setIndex(0);
    setShowItems(false);
  }, [palaceId]);

  if (locations.length === 0) return <div>No locations</div>;

  const current = locations[index];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={() => navigate(`/palaces/${palaceId}`)}>Back</IonButton>
          </IonButtons>
          <IonTitle>Walkthrough</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>{index + 1}. {current.name}</h2>

        <IonButton expand="block" onClick={() => setShowItems(!showItems)}>
          {showItems ? 'Hide' : 'Reveal'}
        </IonButton>

        {showItems && (
          <ul>
            {current.items.map(i => (
              <li key={i.id}>{i.title}</li>
            ))}
          </ul>
        )}

        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <IonButton
            disabled={index === 0}
            onClick={() => { setIndex(index - 1); setShowItems(false); }}
          >
            Previous
          </IonButton>

          <IonButton
            disabled={index === locations.length - 1}
            onClick={() => { setIndex(index + 1); setShowItems(false); }}
          >
            Next
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default WalkthroughPage;