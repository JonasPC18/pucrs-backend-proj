import { Assinatura } from '../../domain/entities/assinatura.entity';
import { AssinaturaStatus } from '../../domain/repositories/assinatura.repository';

export class AssinaturaResponseDto {
  codigoAssinatura: number;
  codigoCliente: number;
  codigoPlano: number;
  dataInicio: Date;
  dataFim: Date;
  status: AssinaturaStatus;

  static fromEntity(assinatura: Assinatura): AssinaturaResponseDto {
    const dto = new AssinaturaResponseDto();
    dto.codigoAssinatura = assinatura.codigo;
    dto.codigoCliente = assinatura.codCli ?? assinatura.cliente?.codigo;
    dto.codigoPlano = assinatura.codPlano ?? assinatura.plano?.codigo;
    dto.dataInicio = assinatura.inicioFidelidade;
    dto.dataFim = assinatura.fimFidelidade;
    dto.status = this.resolveStatus(assinatura);
    return dto;
  }

  private static resolveStatus(assinatura: Assinatura): AssinaturaStatus {
    const hoje = new Date();
    return hoje < new Date(assinatura.fimFidelidade)
      ? AssinaturaStatus.ATIVO
      : AssinaturaStatus.CANCELADO;
  }
}
