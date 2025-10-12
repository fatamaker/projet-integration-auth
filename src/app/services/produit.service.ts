import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Formation } from '../model/formation.model';


const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};


@Injectable({
  providedIn: 'root'
})
export class FormationService {
  apiURL: string = 'http://localhost:8081/Formations/api/all';


  formations! : Formation[]; //un tableau de produits
  //categories : Categorie[];
 

  constructor(private http : HttpClient) { 
    
  }

  listeFormation(): Observable<Formation[]>{
    return this.http.get<Formation[]>(this.apiURL);
    }

  

     
       
}