import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonCard,
  IonCardContent
} from '@ionic/react';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleEnviar = () => {
    if (nombre && email && mensaje) {
      alert(`Gracias ${nombre}, tu consulta fue enviada. Te responderemos a ${email}.`);
      setNombre('');
      setEmail('');
      setMensaje('');
    } else {
      alert('Por favor completa todos los campos');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent>
            <h2>Contáctanos</h2>
            <p>¿Tienes preguntas sobre nuestros productos? ¡Estamos aquí para ayudarte!</p>
            
            <IonItem>
              <IonInput
                label="Tu nombre"
                labelPlacement="floating"
                placeholder="Escribe tu nombre"
                value={nombre}
                onIonChange={(e) => setNombre(e.detail.value)}
              />
            </IonItem>
            
            <IonItem>
              <IonInput
                label="Tu email"
                labelPlacement="floating"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value)}
              />
            </IonItem>
            
            <IonItem>
              <IonTextarea
                label="Tu mensaje"
                labelPlacement="floating"
                placeholder="Escribe tu consulta aquí"
                value={mensaje}
                rows={4}
                onIonChange={(e) => setMensaje(e.detail.value)}
              />
            </IonItem>
            
            <IonButton expand="block" onClick={handleEnviar} style={{ marginTop: '20px' }}>
              Enviar Consulta
            </IonButton>
          </IonCardContent>
        </IonCard>
        
        <IonCard>
          <IonCardContent>
            <h3>Información de Contacto</h3>
            <p><strong>Dirección:</strong> Enrique Segoviano, Ciudad de mexico</p>
            <p><strong>Teléfono:</strong> (777) 777-7777</p>
            <p><strong>Email:</strong> info@computadoras.com</p>
            <p><strong>Horarios:</strong> Lun-Vie 9:00-18:00, Sáb 9:00-14:00</p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}