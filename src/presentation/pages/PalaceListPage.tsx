import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonModal
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { Palace } from '../../domain/models/Palace';
import { PalaceService } from '../../application/services/PalaceService';
import { PalaceStorage } from '../../infrastructure/storage/PalaceStorage';

const storage = new PalaceStorage();
const service = new PalaceService(storage);

const PalaceListPage: React.FC = () => {
  const [palaces, setPalaces] = useState<Palace[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const navigate = useNavigate(); // <-- replaced useHistory

  useEffect(() => {
    setPalaces(service.getPalaces());
  }, []);

  const addPalace = () => {
    if (!newName) return;

    service.createPalace(newName);
    setPalaces(service.getPalaces());
    setNewName('');
    setShowModal(false);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mind Palace</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonButton expand="block" onClick={() => setShowModal(true)}>
          New Palace
        </IonButton>

        <IonList>
          {palaces.map((p) => (
            <IonItem
              key={p.id}
              button
              onClick={() => navigate(`/palaces/${p.id}`)} // <-- replaced history.push
            >
              <IonLabel>{p.name}</IonLabel>
            </IonItem>
          ))}
        </IonList>

        <IonModal isOpen={showModal}>
          <IonContent className="ion-padding">
            <h2>Create Palace</h2>

            <IonInput
              placeholder="Name"
              value={newName}
              onIonChange={(e) => setNewName(e.detail.value!)}
            />

            <IonButton expand="block" onClick={addPalace}>
              Create
            </IonButton>

            <IonButton expand="block" fill="clear" onClick={() => setShowModal(false)}>
              Cancel
            </IonButton>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default PalaceListPage;