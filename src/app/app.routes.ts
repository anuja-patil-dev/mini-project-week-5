import { Routes } from '@angular/router';
import { StationList } from './stations/station-list/station-list';
import { StationDetail } from './stations/station-detail/station-detail';
import { Card } from './shared/card/card';
import { StationForm } from './stations/station-form/station-form';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    {path:'',
        redirectTo:'stations',
        pathMatch:'full'
    },
    {
        path:'stations',
        component:StationList
    },
    {
        path:'station/new',
        component:StationForm
    },
   
    
    {
        path:'stations/:id/edit',
        component:StationForm
    },
     {
        path:'station/:id',
        component:StationDetail
    },
    {
        path:'**',
        component:NotFound
    }

];
