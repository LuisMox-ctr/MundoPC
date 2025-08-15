import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg
} from '@ionic/react';
const styles = {
  cardimage:{
    width: '60%',
    height: 'auto',
  }
};


export default function Explora() {
  
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Explora Productos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Computadoras Destacadas</h2>
        
        <IonCard style={styles.cardimage}> 
          <IonImg  
            src="/images/xtremePc.jpg" 
            alt="Gaming PC" 
          />
          <IonCardHeader>
            <IonCardTitle>Gaming PC Xtreme</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Computadora para gaming con RTX 4080, AMD Ryzen 7, 32GB RAM. Perfecta para juegos AAA y streaming profesional.
          </IonCardContent>
        </IonCard>

        <IonCard style={styles.cardimage}> 
          <IonImg 
            src="/images/Macbook.png" 
            alt="MacBook Pro" 
          />
          <IonCardHeader>
            <IonCardTitle>MacBook Pro M3</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Laptop profesional con chip M3, 16GB RAM, pantalla Retina. Ideal para diseño gráfico y desarrollo de aplicaciones.
          </IonCardContent>
        </IonCard>

        <IonCard style={styles.cardimage}> 
          <IonImg 
            src="/images/allInOne.jpg" 
            alt="All-in-One PC" 
          />
          <IonCardHeader>
            <IonCardTitle>All-in-One Elegance</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Computadora todo en uno ideal para oficina y uso doméstico. Pantalla 4K de 27 pulgadas con diseño minimalista.
          </IonCardContent>
        </IonCard>

      </IonContent>
    </IonPage>
  );
}