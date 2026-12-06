import { BellRing } from 'lucide-react';
import { ConfiguracaoSection, ConfiguracaoToggle } from './ConfiguracaoSection';
import type { ConfiguracaoNotificacoes } from '../../types/configuracao';

interface Props {
  dados: ConfiguracaoNotificacoes;
  onChange: (d: ConfiguracaoNotificacoes) => void;
}

export function ConfiguracaoNotificacoesSection({ dados, onChange }: Props) {
  const toggles: {
    key: keyof ConfiguracaoNotificacoes;
    label: string;
    description: string;
  }[] = [
    { key: 'email', label: 'E-mail', description: 'Receber avisos na caixa institucional.' },
    { key: 'push', label: 'Notificações push', description: 'Exibir avisos no navegador.' },
    { key: 'sms', label: 'SMS', description: 'Enviar mensagens para o celular cadastrado.' },
    {
      key: 'alertasCriticos',
      label: 'Alertas críticos',
      description: 'Avisar sobre situações que exigem resposta imediata.',
    },
    {
      key: 'alertasOperacionais',
      label: 'Alertas operacionais',
      description: 'Acompanhar atualizações das operações em andamento.',
    },
    {
      key: 'resumoSemanal',
      label: 'Resumo semanal',
      description: 'Receber um compilado das atividades da semana.',
    },
  ];

  return (
    <ConfiguracaoSection
      id="config-notificacoes"
      title="Notificações"
      description="Escolha os canais e os tipos de aviso que deseja acompanhar."
      icon={<BellRing size={20} />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {toggles.map(({ key, label, description }) => (
          <ConfiguracaoToggle
            key={key}
            title={label}
            description={description}
            checked={dados[key]}
            onChange={(checked) => onChange({ ...dados, [key]: checked })}
          />
        ))}
      </div>
    </ConfiguracaoSection>
  );
}
