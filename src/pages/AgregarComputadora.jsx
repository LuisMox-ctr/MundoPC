import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonButton,
  IonInput,
  IonTextarea,
  IonAlert,
  IonCard,
  IonCardContent,
  IonItem,
  IonImg,
  IonIcon
} from '@ionic/react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { useHistory } from 'react-router-dom';
import { camera, save, list, laptop } from 'ionicons/icons';

export default function AgregarComputadora({ onAdd }) {
  const navigate = useHistory();
  const [foto, setFoto] = useState(null);
  const [nombre, setNombre] = useState('');
  const [marca, setMarca] = useState('');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const tomarFoto = async () => {
    try {
      const imagen = await Camera.getPhoto({
        resultType: CameraResultType.DataUrl,
        quality: 90,
        allowEditing: false
      });
      setFoto(imagen.dataUrl);
    } catch (error) {
      console.error('Error al tomar foto:', error);
      setAlertMessage('Error al tomar la foto. Intenta nuevamente.');
      setShowAlert(true);
    }
  };

  const guardar = () => {
    if (!nombre || !marca || !precio || !descripcion) {
      setAlertMessage('Por favor completa todos los campos');
      setShowAlert(true);
      return;
    }

    onAdd({
      nombre,
      marca,
      precio: precio.startsWith('$') ? precio : `$${precio}`,
      descripcion,
      foto: foto ? (foto.startsWith('data:image') ? foto : `data:image/jpeg;base64,${foto}`) : null,
      id: Date.now()
    });

    setFoto(null);
    setNombre('');
    setMarca('');
    setPrecio('');
    setDescripcion('');
    
    setAlertMessage(`Computadora "${nombre}" agregada exitosamente`);
    setShowAlert(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Agregar Computadora</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IonIcon icon={laptop} />
              Nueva Computadora
            </h2>
            
            {/* Sección de foto */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <IonButton expand="block" onClick={tomarFoto} color="secondary">
                <IonIcon icon={camera} slot="start" />
                Tomar Foto
              </IonButton>
              {foto && (
                <div style={{ marginTop: '15px' }}>
                  <IonImg
                    src={foto}
                    style={{ 
                      maxHeight: '200px', 
                      width: '100%', 
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: '2px solid #3880ff'
                    }}
                  />
                </div>
              )}
            </div>
            
            <IonItem>
              <IonInput
                label="Nombre del modelo"
                placeholder="Ej: Gaming Xtreme Pro"
                value={nombre}
                onIonChange={(e) => setNombre(e.detail.value)}
              />
            </IonItem>
            
            <IonItem>
              <IonInput
                label="Marca"
                placeholder="Ej: HP, Dell, Apple, ASUS"
                value={marca}
                onIonChange={(e) => setMarca(e.detail.value)}
              />
            </IonItem>
            
            <IonItem>
              <IonInput
                label="Precio"
                placeholder="Ej: 999 o $999"
                value={precio}
                onIonChange={(e) => setPrecio(e.detail.value)}
              />
            </IonItem>
            
            <IonItem>
              <IonTextarea
                label="Descripción"
                placeholder="Especificaciones técnicas, características principales..."
                value={descripcion}
                rows={4}
                onIonChange={(e) => setDescripcion(e.detail.value)}
              />
            </IonItem>
            
            <IonButton expand="block" onClick={guardar} style={{ marginTop: '20px' }}>
              <IonIcon icon={save} slot="start" />
              Guardar Computadora
            </IonButton>
            
            <IonButton 
              expand="block" 
              fill="outline" 
              onClick={() => navigate.push('/lista')}
              style={{ marginTop: '10px' }}
            >
              <IonIcon icon={list} slot="start" />
              Ver Inventario
            </IonButton>
          </IonCardContent>
        </IonCard>
        
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={alertMessage.includes('exitosamente') ? 'Éxito' : 'Error'}
          message={alertMessage}
          buttons={[{
            text: 'OK',
            handler: () => {
              if (alertMessage.includes('exitosamente')) {
                navigate.push('/lista');
              }
            }
          }]}
        />
      </IonContent>
    </IonPage>
  );
}