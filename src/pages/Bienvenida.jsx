import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardContent,
  IonFab,
  IonFabButton
} from '@ionic/react';

export default function Bienvenida() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Bienvenida</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '15px',
          padding: '2rem',
          textAlign: 'center',
          color: 'white',
          marginBottom: '2rem'
        }}>
          <h1>💻 Mundo Computadoras</h1>
          <p>Descubre las mejores computadoras y tecnología</p>
        </div>
        
        <IonCard>
          <div style={{
            height: '200px',
            background: 'linear-gradient(45deg, #1e3c72, #2a5298)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem'
          }}>
            💻🖥️⌨️
          </div>
          <IonCardContent>
            <h2>Bienvenido a nuestra tienda</h2>
            <p>Encuentra las mejores computadoras, laptops y accesorios tecnológicos del mercado.</p>
          </IonCardContent>
        </IonCard>
        
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => alert('¡Explora nuestros productos!')}>
            <span>+</span>
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
}