import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly resultIndex = signal(0);

  constructor() {
    effect(() => {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
  }

  /** Substitua pelo número real com DDI + DDD (somente dígitos). */
  private readonly whatsappNumber = '5511999999999';

  protected readonly navLinks = [
    { href: '#inicio', label: 'Início' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#metodo', label: 'Método' },
    { href: '#resultados', label: 'Resultados' },
    { href: '#contato', label: 'Contato' },
  ] as const;

  protected readonly credentials = [
    {
      title: 'Ex atleta',
      text: 'Quem já subiu no palco sabe o que o corpo exige — e o que o treino precisa entregar pra chegar lá.',
      icon: 'medal' as const,
    },
    {
      title: 'Árbitro oficial',
      text: 'Árbitro da @showsdefisiculturismo. Olho técnico pra postura, proporção e execução que a maioria ignora.',
      icon: 'whistle' as const,
    },
    {
      title: '+30 anos de treino',
      text: 'Décadas de prática, erro e ajuste. Experiência que nenhuma planilha pronta da internet substitui.',
      icon: 'clock' as const,
    },
  ] as const;

  protected readonly methodSteps = [
    {
      step: '01',
      title: 'Diagnóstico sem achismo',
      text: 'Analiso seu histórico, rotina e objetivo. Você sai sabendo exatamente o que precisa mudar — e por quê.',
    },
    {
      step: '02',
      title: 'Treino sob medida',
      text: 'Protocolo com progressão clara e correção de execução. Cada sessão tem meta. Nada de treino “só pra suar”.',
    },
    {
      step: '03',
      title: 'Cobrança que gera resultado',
      text: 'Ajustes constantes e acompanhamento de perto. Você para de treinar sozinho e passa a treinar com direção.',
    },
  ] as const;

  protected readonly results = [
    {
      name: 'Aluno — transformação',
      detail: 'Composição corporal e postura',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      note: 'Espaço para foto de resultado',
    },
    {
      name: 'Aluna — definição',
      detail: 'Força e estética',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      note: 'Espaço para foto de resultado',
    },
    {
      name: 'Aluno — performance',
      detail: 'Hipertrofia e condicionamento',
      beforeLabel: 'Antes',
      afterLabel: 'Depois',
      note: 'Espaço para foto de resultado',
    },
  ] as const;

  protected whatsappLink(message: string): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  protected readonly ctaPrimary = this.whatsappLink(
    'Olá Vitor! Quero meu acompanhamento personalizado. Meu objetivo é evoluir de verdade — como começamos?',
  );

  protected readonly ctaSecondary = this.whatsappLink(
    'Olá Vitor! Estou cansado(a) de treino genérico e quero um plano sob medida com você. Tem vaga?',
  );

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected goToResult(index: number): void {
    this.resultIndex.set(index);
  }

  protected prevResult(): void {
    const total = this.results.length;
    this.resultIndex.update((i) => (i - 1 + total) % total);
  }

  protected nextResult(): void {
    const total = this.results.length;
    this.resultIndex.update((i) => (i + 1) % total);
  }
}
