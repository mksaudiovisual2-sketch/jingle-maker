import { Injectable } from '@nestjs/common';
import { JingleEstilo } from '@prisma/client';

export interface JingleBriefing {
  nomeEmpresa: string;
  segmento: string;
  estilo: JingleEstilo;
  publicoAlvo: string;
  diferenciais: string;
}

export interface LetraEstruturada {
  verso: string[];
  refrao: string;
  callToAction: string;
  raw: string; // texto completo para exibição/edição
}

/**
 * Gera letra de jingle baseada em templates por estilo.
 * Arquitetura preparada para futura integração com OpenAI ou outro provider.
 */
@Injectable()
export class JingleGeneratorService {
  generate(briefing: JingleBriefing): LetraEstruturada {
    switch (briefing.estilo) {
      case 'animado':
        return this.gerarAnimado(briefing);
      case 'emocional':
        return this.gerarEmocional(briefing);
      case 'moderno':
        return this.gerarModerno(briefing);
      default:
        return this.gerarModerno(briefing);
    }
  }

  private gerarAnimado(b: JingleBriefing): LetraEstruturada {
    const verso = [
      `${b.nomeEmpresa}, ${b.segmento} de verdade!`,
      `Para você, ${b.publicoAlvo}, com toda a energia!`,
      b.diferenciais ? `${b.diferenciais} — é isso que nos move!` : 'Qualidade e sorriso no rosto!',
    ];
    const refrao = `${b.nomeEmpresa}! Venha conhecer, ${b.nomeEmpresa}!`;
    const cta = `Ligue agora, acesse, ${b.nomeEmpresa} — sua escolha certa!`;
    const raw = [verso.join('\n'), refrao, cta].join('\n\n');
    return { verso, refrao, callToAction: cta, raw };
  }

  private gerarEmocional(b: JingleBriefing): LetraEstruturada {
    const verso = [
      `Há marcas que tocam o coração. ${b.nomeEmpresa} é uma delas.`,
      `No ${b.segmento}, pensamos em quem importa: você, ${b.publicoAlvo}.`,
      b.diferenciais ? `Com ${b.diferenciais}, construímos histórias.` : 'Com cuidado e dedicação, todos os dias.',
    ];
    const refrao = `${b.nomeEmpresa} — mais que um nome, um sentimento.`;
    const cta = `Conte conosco. ${b.nomeEmpresa}, onde você é especial.`;
    const raw = [verso.join('\n'), refrao, cta].join('\n\n');
    return { verso, refrao, callToAction: cta, raw };
  }

  private gerarModerno(b: JingleBriefing): LetraEstruturada {
    const verso = [
      `${b.nomeEmpresa}. ${b.segmento} no seu tempo.`,
      `Para ${b.publicoAlvo}: solução, clareza, resultado.`,
      b.diferenciais ? `Diferencial? ${b.diferenciais}.` : 'Inovação e compromisso.',
    ];
    const refrao = `${b.nomeEmpresa} — simples, direto, seu.`;
    const cta = `Acesse. Experimente. ${b.nomeEmpresa}.`;
    const raw = [verso.join('\n'), refrao, cta].join('\n\n');
    return { verso, refrao, callToAction: cta, raw };
  }

  /**
   * Ponto de extensão: no futuro, chamar provider externo (OpenAI etc.)
   * e manter esta interface para o restante do sistema.
   */
  // async generateWithAI(briefing: JingleBriefing): Promise<LetraEstruturada> {
  //   // const response = await this.openAi.chat.completions.create({ ... });
  //   // return this.parseAIResponse(response);
  //   return this.generate(briefing);
  // }
}
