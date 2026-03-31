import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonBackButton,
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

const TestModePage: React.FC<Props> = ({ palaceId }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate(); // <-- useNavigate for programmatic navigation

  useEffect(() => {
    setLocations(locationService.getLocations(palaceId));
    setIndex(0);      // reset index when palaceId changes
    setRevealed(false);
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
          <IonTitle>Test Mode</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>{index + 1}. {current.name}</h2>

        {!revealed && (
          <IonButton expand="block" onClick={() => setRevealed(true)}>
            Reveal Answer
          </IonButton>
        )}

        {revealed && (
          <>
            <ul>
              {current.items.map(i => (
                <li key={i.id}>{i.title}</li>
              ))}
            </ul>

            <IonButton
              expand="block"
              onClick={() => { setIndex(index + 1); setRevealed(false); }}
              disabled={index === locations.length - 1}
            >
              Next
            </IonButton>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default TestModePage;