import { Formation } from './../model/formation.model';
import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormationService } from '../services/produit.service';

@Component({
  selector: 'app-produits',
  imports: [CommonModule],
  templateUrl: './produits.component.html',
  styleUrl: './produits.component.css'
})
export class ProduitsComponent implements OnInit {

     formations! : Formation[]; //un tableau de Produit
     
     constructor(private formationtService: FormationService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerProduits();
      }
    
      chargerProduits(){
        this.formationtService.listeFormation().subscribe(prods => {
          console.log(prods);
          this.formations = prods;
          });
      }
   

 
  

}
