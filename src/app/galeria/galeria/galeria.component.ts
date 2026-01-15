import { Component, OnInit } from '@angular/core';
import { Lugar } from '../../lugares/lugar';
import { Categoria } from '../../categorias/categoria';
import { CategoriaService } from '../../categorias/categoria.service';
import { LugarService } from '../../lugares/lugar.service';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.scss'
})
export class GaleriaComponent implements OnInit {


  lugarFiltro: Lugar[] =[];
  categoriaFiltro: Categoria[]=[];

  nomeFiltro: string = '';
  categoriaFilter: string = '';


  constructor(private serviceCategoria: CategoriaService,
              private serviceLugar : LugarService
  ){}

  ngOnInit(): void {
   this.carregaCategoria();
   this.carregaLugar();
  }

  carregaCategoria(){
    this.serviceCategoria.obterTodos().subscribe(categorias => this.categoriaFiltro = categorias);
  }

  carregaLugar(){
    this.serviceLugar.obterTodos().subscribe(lugares=> this.lugarFiltro=lugares);
  }
  getTotalEstrelas(lugar: Lugar): string {
    return '&#9733;'.repeat(lugar.avaliacao || 0) + '&#9734;'.repeat(5 - (lugar.avaliacao || 0))
  }

  filtrar(){
    console.log('valores', this.nomeFiltro, this.categoriaFilter)
    this.serviceLugar.filtrar(this.nomeFiltro,this.categoriaFilter).subscribe(
      result => this.lugarFiltro = result
    )
  }
}
