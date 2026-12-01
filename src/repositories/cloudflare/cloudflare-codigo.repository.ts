import {
  CodigoRepository
} from "../codigo.repository";

export class CloudflareCodigoRepository
  implements CodigoRepository
{
  async existe() {
    return false;
  }
}  