import { useState, useEffect } from 'react';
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
  IonLabel,
  setupIonicReact
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route, Switch } from 'react-router-dom';
import { home, call, add, list, laptop } from 'ionicons/icons';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

import Tabs from './pages/Tabs';
import Contacto from './pages/Contacto';
import AgregarComputadora from './pages/AgregarComputadora';
import ListaComputadoras from './pages/ListaComputadoras';

setupIonicReact();

export default function App() {
  const [computadoras, setComputadoras] = useState([]);

  useEffect(() => {
    const computadorasGuardadas = localStorage.getItem('computadoras');
    if (computadorasGuardadas) {
      try {
        const data = JSON.parse(computadorasGuardadas);
        setComputadoras(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error al cargar computadoras:', error);
        setComputadoras([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('computadoras', JSON.stringify(computadoras));
  }, [computadoras]);

  const agregarComputadora = (nueva) => {
    const nuevaComputadora = {
      ...nueva,
      id: Date.now()
    };
    setComputadoras(prevComputadoras => [...prevComputadoras, nuevaComputadora]);
  };

  const eliminarComputadora = (index) => {
    setComputadoras(prevComputadoras => {
      const nuevasComputadoras = prevComputadoras.filter((_, i) => i !== index);
      return nuevasComputadoras;
    });
  };

  return (
    <IonApp>
      <IonReactRouter>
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
                <IonItem routerLink="/tabs" routerDirection="none">
                  <IonIcon icon={home} slot="start" />
                  <IonLabel>Inicio</IonLabel>
                </IonItem>
                
                <IonItem routerLink="/contacto" routerDirection="none">
                  <IonIcon icon={call} slot="start" />
                  <IonLabel>Contacto</IonLabel>
                </IonItem>
                
                <IonItem routerLink="/agregar" routerDirection="none">
                  <IonIcon icon={add} slot="start" />
                  <IonLabel>Agregar Computadora</IonLabel>
                </IonItem>
                
                <IonItem routerLink="/lista" routerDirection="none">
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
            <Switch>
              <Route path="/tabs" component={Tabs} />
              <Route path="/contacto" component={Contacto} />
              <Route 
                path="/agregar" 
                render={(props) => (
                  <AgregarComputadora 
                    onAdd={agregarComputadora} 
                    {...props} 
                  />
                )} 
              />
              <Route
                path="/lista"
                render={(props) => (
                  <ListaComputadoras 
                    computadoras={computadoras} 
                    onDelete={eliminarComputadora} 
                    {...props} 
                  />
                )}
              />
              <Redirect exact from="/" to="/tabs/bienvenida" />
              <Redirect to="/tabs/bienvenida" />
            </Switch>
          </IonRouterOutlet>
        </IonSplitPane>
      </IonReactRouter>
    </IonApp>
  );
}