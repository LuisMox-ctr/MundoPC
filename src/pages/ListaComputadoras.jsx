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
  IonButton,
  IonGrid,
  IonImg,
  IonIcon
} from '@ionic/react';
import { trash, pricetag, desktop } from 'ionicons/icons';

export default function ListaComputadoras({ computadoras = [], onDelete }) {
  const handleDelete = (index) => {
    console.log('Eliminando computadora en índice:', index);
    console.log('Total computadoras antes:', computadoras.length);
    onDelete(index);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Inventario de Computadoras</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {!computadoras || computadoras.length === 0 ? (
          <IonCard>
            <IonCardContent style={{ textAlign: 'center', padding: '3rem' }}>
              <IonIcon 
                icon={desktop} 
                style={{ fontSize: '4rem', color: '#ccc', marginBottom: '1rem' }}
              />
              <h2>No hay computadoras registradas</h2>
              <p>Agrega tu primera computadora desde el menú</p>
            </IonCardContent>
          </IonCard>
        ) : (
          <IonGrid>
            {computadoras.map((computadora, index) => (
              <IonCard key={computadora.id || index} style={{ margin: '10px 0' }}>
                {/* Mostrar foto si existe, sino mostrar el fondo con icono */}
                {computadora.foto ? (
                  <div style={{
                    width: '100%',
                    height: '200px',
                    overflow: 'hidden',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#f5f5f5'
                  }}>
                    <IonImg
                      src={computadora.foto}
                      alt={computadora.nombre}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                ) : (
                  <div style={{
                    height: '120px',
                    background: `linear-gradient(135deg, hsl(${index * 50}, 60%, 70%), hsl(${index * 50 + 40}, 60%, 80%))`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IonIcon 
                      icon={desktop} 
                      style={{ fontSize: '3rem', color: 'white' }}
                    />
                  </div>
                )}
                
                <IonCardHeader>
                  <IonCardTitle>{computadora.nombre}</IonCardTitle>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ 
                      color: '#666', 
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <IonIcon icon={pricetag} style={{ fontSize: '0.9rem' }} />
                      {computadora.marca}
                    </span>
                    <span style={{ color: '#3880ff', fontWeight: 'bold', fontSize: '1.1rem' }}>
                      {computadora.precio}
                    </span>
                  </div>
                </IonCardHeader>
                
                <IonCardContent>
                  <p>{computadora.descripcion}</p>
                  <IonButton
                    color="danger"
                    size="small"
                    onClick={() => handleDelete(index)}
                    style={{ marginTop: '10px' }}
                  >
                    <IonIcon icon={trash} slot="start" />
                    Eliminar
                  </IonButton>
                </IonCardContent>
              </IonCard>
            ))}
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
}