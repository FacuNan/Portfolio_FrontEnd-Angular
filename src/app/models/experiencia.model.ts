export interface Experiencia {
    id: number;
    empresa: string;
    puesto: string;
    descripcion: string;
    fecha_inicio: string;
    fecha_finalizacion: string | null;
}