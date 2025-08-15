import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonButtons, 
  IonMenuButton, 
  IonContent,
  IonCard,
  IonCardContent
} from '@ionic/react';

export default function Acerca() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton /> 
          </IonButtons>
          <IonTitle>Acerca de Nosotros</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <IonCardContent>
            <h2>🏢 Nuestra Empresa</h2>
            <p>Somos una empresa especializada en venta de computadoras y tecnología con más de 10 años de experiencia en el mercado.</p>
            
            <h3>🎯 Nuestra Misión</h3>
            <p>Proporcionar tecnología de calidad a precios competitivos, brindando el mejor servicio al cliente.</p>
            
            <h3>🌟 Nuestros Valores</h3>
            <ul>
              <li>Calidad en productos y servicios</li>
              <li>Precios competitivos</li>
              <li>Atención personalizada</li>
              <li>Soporte técnico especializado</li>
            </ul>
            
            <h3>📈 Nuestros Servicios</h3>
            <ul>
              <li>Venta de computadoras y laptops</li>
              <li>Ensamblaje de equipos personalizados</li>
              <li>Soporte técnico y mantenimiento</li>
              <li>Garantía extendida</li>
              <li>Financiamiento disponible</li>
            </ul>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}