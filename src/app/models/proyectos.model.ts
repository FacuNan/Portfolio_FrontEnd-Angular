export interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string;
  github_url: string;
  demo_url: string;
  fecha_inicio: string;
  fecha_finalizacion: string | null;
  publicado: boolean;
  destacado: boolean;
  creado: string;
  actualizado: string;
  imagen: string | null;
  
}