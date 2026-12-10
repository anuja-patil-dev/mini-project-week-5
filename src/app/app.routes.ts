import { Routes } from '@angular/router';
import { StationList } from './stations/station-list/station-list';
import { StationDetail } from './stations/station-detail/station-detail';
import { Card } from './shared/card/card';
import { StationForm } from './stations/station-form/station-form';
import { NotFound } from './not-found/not-found';
import { Home } from './component/home/home';

export const routes: Routes = [
    {path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
        component:Home
    },
   {
    path:'stations',
    loadChildren:()=>import('./stations.routes').then(m=>m.stationRoute)
   },
    {
        path:'**',
        component:NotFound
    }

];
