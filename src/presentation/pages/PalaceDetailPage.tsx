import React, { useEffect, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonModal,
  IonInput,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { Location } from '../../domain/models/Location';
import { PalaceService } from '../../application/services/PalaceService';
import { LocationService } from '../../application/services/LocationService';
import { MemoryItemService } from '../../application/services/MemoryItemService';
import { PalaceStorage } from '../../infrastructure/storage/PalaceStorage';

const storage = new PalaceStorage();
const palaceService = new PalaceService(storage);
const locationService = new LocationService(palaceService);
const itemService = new MemoryItemService(palaceService);

type Props = {
  palaceId: string;
};

const PalaceDetailPage: React.FC<Props> = ({ palaceId }) => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalLocationId, setModalLocationId] = useState<string | null>(null);
  const [newItemTitle, setNewItemTitle] = useState('');
  const navigate = useNavigate(); // <-- useNavigate instead of useHistory

  const load = () => {
    setLocations(locationService.getLocations(palaceId));
  };

  useEffect(() => {
    load();
  }, [palaceId]);

  const addLocation = () => {
    const name = prompt('Location name?'); // Can replace with a modal later
    if (!name) return;

    locationService.addLocation(palaceId, name);
    load();
  };

  const openAddItemModal = (locationId: string) => {
    setModalLocationId(locationId);
    setNewItemTitle('');
    setModalOpen(true);
  };

  const addItem = () => {
    if (!modalLocationId || !newItemTitle) return;

    itemService.addItem(palaceId, modalLocationId, newItemTitle);
    setModalOpen(false);
    load();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/palaces" />
          </IonButtons>
          <IonTitle>Palace</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonButton expand="block" onClick={addLocation}>
          Add Location
        </IonButton>

        <IonButton
          expand="block"
          color="secondary"
          onClick={() => navigate(`/palaces/${palaceId}/walkthrough`)}
        >
          Start Walkthrough
        </IonButton>

        <IonButton
          expand="block"
          color="tertiary"
          onClick={() => navigate(`/palaces/${palaceId}/test`)}
        >
          Start Test Mode
        </IonButton>

        {locations.map((l) => (
          <IonCard key={l.id}>
            <IonCardContent>
              <h3>
                {l.order + 1}. {l.name}
              </h3>

              <IonButton size="small" onClick={() => openAddItemModal(l.id)}>
                Add Memory Item
              </IonButton>

              <IonList>
                {l.items.map((item) => (
                  <IonItem key={item.id}>
                    <IonLabel>{item.title}</IonLabel>
                  </IonItem>
                ))}
              </IonList>
            </IonCardContent>
          </IonCard>
        ))}

        {/* Modal for adding memory item */}
        <IonModal isOpen={modalOpen} onDidDismiss={() => setModalOpen(false)}>
          <IonContent className="ion-padding">
            <h2>Add Memory Item</h2>

            <IonInput
              placeholder="Enter item title"
              value={newItemTitle}
              onIonChange={(e) => setNewItemTitle(e.detail.value!)}
            />

            <IonButton expand="block" onClick={addItem}>
              Add Item
            </IonButton>

            <IonButton
              expand="block"
              fill="clear"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </IonButton>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default PalaceDetailPage;