import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet
} from '@ionic/react';
import { home, laptop, informationCircle } from 'ionicons/icons';

import { Route, Redirect, Switch } from 'react-router-dom';

import Bienvenida from './Bienvenida';
import Explora from './Explora';
import Acerca from './Acerca';

export default function Tabs() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Switch>
          <Route exact path="/tabs/bienvenida" component={Bienvenida} />
          <Route exact path="/tabs/explora" component={Explora} />
          <Route exact path="/tabs/acerca" component={Acerca} />
          <Route exact path="/tabs">
            <Redirect to="/tabs/bienvenida" />
          </Route>
        </Switch>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="bienvenida" href="/tabs/bienvenida">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>
        <IonTabButton tab="explora" href="/tabs/explora">
          <IonIcon icon={laptop} />
          <IonLabel>Productos</IonLabel>
        </IonTabButton>
        <IonTabButton tab="acerca" href="/tabs/acerca">
          <IonIcon icon={informationCircle} />
          <IonLabel>Acerca</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}