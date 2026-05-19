export class CreateBookDto {
  title!: string;
  subtitle!: string;
  isbn?: number;
  published?: boolean;
}
