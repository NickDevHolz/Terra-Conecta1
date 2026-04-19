import type { MetricCard, RecentActivityItem, StatusPanelItem } from '../model/dashboard.model';

export function getMetrics(): MetricCard[] {
  return [
    { title: 'Solicitações abertas', value: '18', delta: '+12% desde ontem', description: 'Ativas em atendimento ou aguardando confirmação.' },
    { title: 'Usuárias ativas', value: '134', delta: '+8% no mês', description: 'Mulheres com acessos e registros recentes.' },
    { title: 'Média de resposta', value: '2h 18m', delta: '-28% desde semana passada', description: 'Tempo médio para resposta inicial.' }
  ];
}

export function getStatusItems(): StatusPanelItem[] {
  return [
    { title: 'Operacional', value: 'Normal', icon: '⚙️', color: 'text-emerald-400' },
    { title: 'Alertas', value: '3', icon: '🚨', color: 'text-amber-400' },
    { title: 'Documentos pendentes', value: '9', icon: '📄', color: 'text-cyan-400' }
  ];
}

export function getRecentActivities(): RecentActivityItem[] {
  return [
    { id: '1', title: 'Nova solicitação registrada', description: 'Solicitação de assistência agendada para propriedade rural.', date: 'Há 20 minutos' },
    { id: '2', title: 'Usuária atualizou perfil', description: 'Dados de contato e localidade atualizados.', date: '1 hora atrás' },
    { id: '3', title: 'Documentação enviada', description: 'Fotos e comprovante de validade recebidos.', date: '3 horas atrás' }
  ];
}
