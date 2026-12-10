import { Routes } from "@angular/router";
import { StationList } from "./stations/station-list/station-list";
import { StationForm } from "./stations/station-form/station-form";
import { StationDetail } from "./stations/station-detail/station-detail";


export const stationRoute: Routes=[
     {
        path:'',
        component:StationList
    },
    {
        path:'new',
        component:StationForm
    },
   
    
    {
        path:':id/edit',
        component:StationForm
    },
     {
        path:':id',
        component:StationDetail
    },
]