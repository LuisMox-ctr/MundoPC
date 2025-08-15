import { useState } from 'react';
import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonRouterOutlet,
  IonIcon,
  IonLabel
} from '@ionic/react';
import { 
  home, 
  call, 
  add, 
  list, 
  laptop 
} from 'ionicons/icons';

import Tabs from './Tabs';
import Contacto from './Contacto';
import AgregarComputadora from './AgregarComputadora';
import ListaComputadoras from './ListaComputadoras';

export default function ComputerStoreApp() {
  const [currentPage, setCurrentPage] = useState('tabs');
  const [computadoras, setComputadoras] = useState([]);

  const agregarComputadora = (nueva) => {
    setComputadoras(prevComputadoras => [...prevComputadoras, nueva]);
  };

  const eliminarComputadora = (index) => {
    setComputadoras(prevComputadoras => {
      const nuevasComputadoras = prevComputadoras.filter((_, i) => i !== index);
      return nuevasComputadoras;
    });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'tabs':
        return <Tabs />;
      case 'contacto':
        return <Contacto />;
      case 'agregar':
        return <AgregarComputadora onAdd={agregarComputadora} />;
      case 'lista':
        return <ListaComputadoras computadoras={computadoras} onDelete={eliminarComputadora} />;
      default:
        return <Tabs />;
    }
  };

  return (
    <IonApp style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <IonSplitPane contentId="main-content">
        <IonMenu contentId="main-content">
          <IonHeader>
            <IonToolbar color="primary">
              <IonTitle>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <IonIcon icon={laptop} />
                  Mundo Computadoras
                </div>
              </IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem button onClick={() => setCurrentPage('tabs')}>
                <IonIcon icon={home} slot="start" />
                <IonLabel>Inicio</IonLabel>
              </IonItem>
              
              <IonItem button onClick={() => setCurrentPage('contacto')}>
                <IonIcon icon={call} slot="start" />
                <IonLabel>Contacto</IonLabel>
              </IonItem>
              
              <IonItem button onClick={() => setCurrentPage('agregar')}>
                <IonIcon icon={add} slot="start" />
                <IonLabel>Agregar Computadora</IonLabel>
              </IonItem>
              
              <IonItem button onClick={() => setCurrentPage('lista')}>
                <IonIcon icon={list} slot="start" />
                <IonLabel>
                  Inventario 
                  {computadoras.length > 0 && (
                    <span style={{ 
                      backgroundColor: '#3880ff', 
                      color: 'white', 
                      borderRadius: '50%', 
                      padding: '2px 8px', 
                      fontSize: '0.8rem',
                      marginLeft: '8px'
                    }}>
                      {computadoras.length}
                    </span>
                  )}
                </IonLabel>
              </IonItem>
            </IonList>
          </IonContent>
        </IonMenu>

        <IonRouterOutlet id="main-content">
          {renderPage()}
        </IonRouterOutlet>
      </IonSplitPane>
    </IonApp>
  );
}