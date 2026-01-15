import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CategoriaService } from '../categoria.service';

@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss'
})
export class CategoriaComponent {

  camposForm: FormGroup;

  constructor(private service:CategoriaService) {
    this.camposForm = new FormGroup({
      nome: new FormControl('', Validators.required),
      descricao: new FormControl('', Validators.required)
    });
  }


  salvar() {

    this.camposForm.markAllAsTouched()

    if (this.camposForm.valid) {
     this.service.salvar(this.camposForm.value)
     .subscribe({
      next:categoria => {
        console.log("categoria salva com sucesso", categoria),
        this.camposForm.reset()
      },
      error: erro=> console.log('algo deu errado', erro)
     });
    }

  }

  isCampoValido(campoNome: string): boolean {
    const campo = this.camposForm.get(campoNome);
    return (campo?.invalid && campo?.touched) || false;
  }
}
