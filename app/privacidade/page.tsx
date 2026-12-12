import React from 'react';

export default function PoliticaDePrivacidade() {
  return (
    <main className="bg-[#050505] text-gray-100 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <a href="/" className="text-[#00f5d4] font-semibold hover:underline text-sm">
          ← Voltar para a página inicial
        </a>

        <h1 className="text-4xl font-bold mt-8 mb-4">Política de Privacidade</h1>
        <p className="text-gray-500 text-sm mb-10">
          Ecossistema Azul — Fluxo Azul e Agenda Azul. Última atualização: 10 de dezembro de 2026.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">1. Quem trata os seus dados</h2>
          <p className="text-gray-400 leading-relaxed">
            O Ecossistema Azul (Fluxo Azul e Agenda Azul) é o controlador dos dados pessoais tratados
            para prestar o serviço, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018 — LGPD).
            Para falar sobre privacidade, use o contato ao final desta página.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">2. Dados que coletamos</h2>
          <p className="text-gray-400 leading-relaxed">
            Coletamos apenas o necessário para o serviço: no cadastro, nome, nome da empresa, e-mail e
            senha (armazenada de forma protegida); no uso, os dados que você cadastra sobre os seus
            clientes (nome, telefone, e-mail e valores de cobranças e agendamentos) e registros de acesso
            e de aceite dos termos. Não coletamos dados de saúde, dados biométricos ou outros dados
            sensíveis.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">3. Para que usamos os dados</h2>
          <p className="text-gray-400 leading-relaxed">
            Usamos os dados para: criar e manter a sua conta; prestar o serviço (cobranças, agenda,
            relatórios e mensagens); processar o pagamento da assinatura; prestar suporte; enviar avisos
            sobre o serviço (vencimento, renovação, manutenção); e melhorar o produto. Não vendemos os
            seus dados nem os dados dos seus clientes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">4. Com quem compartilhamos</h2>
          <p className="text-gray-400 leading-relaxed">
            Os dados ficam armazenados em serviços contratados para operar a plataforma: Supabase (banco
            de dados e autenticação), Vercel (hospedagem do aplicativo e da página) e Google (geração de
            mensagens, quando habilitada). O pagamento da assinatura é processado pelo meio de pagamento
            informado no momento da contratação. As mensagens são enviadas por você, pelo WhatsApp, e
            seguem as regras do próprio WhatsApp. Não compartilhamos dados com terceiros para fins de
            publicidade.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">5. Por quanto tempo guardamos</h2>
          <p className="text-gray-400 leading-relaxed">
            Guardamos os dados enquanto a sua conta estiver ativa e pelo tempo necessário para cumprir
            obrigações legais. Após o cancelamento, você pode pedir a exclusão dos seus dados (veja o item
            6). Dados necessários para comprovar pagamentos ou cumprir a lei podem ser mantidos pelo prazo
            legal, mesmo após a exclusão da conta.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">6. Seus direitos (LGPD, art. 18)</h2>
          <p className="text-gray-400 leading-relaxed">
            Você pode pedir, a qualquer momento: confirmação de que tratamos seus dados; acesso aos seus
            dados; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação
            de dados desnecessários; portabilidade dos seus dados; e revogação do consentimento, quando
            for a base do tratamento. Para exercer qualquer direito, fale com o suporte pelo contato ao
            final desta página. Respondemos em até 15 dias.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">7. Dados dos seus clientes</h2>
          <p className="text-gray-400 leading-relaxed">
            Quando você cadastra os dados dos seus clientes (nome, telefone, e-mail, valores), você é o
            responsável por ter base legal para isso e por informar os seus clientes sobre o tratamento.
            Nós tratamos esses dados apenas para prestar o serviço a você, e não os usamos para nenhuma
            outra finalidade. Você pode exportar e apagar esses dados dentro do aplicativo.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">8. Segurança</h2>
          <p className="text-gray-400 leading-relaxed">
            O acesso é protegido por login e senha, e os dados ficam em servidores seguros com acesso
            restrito. Nenhum sistema é 100% seguro: se você suspeitar de acesso indevido à sua conta,
            troque a senha e avise o suporte imediatamente.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">9. Cookies</h2>
          <p className="text-gray-400 leading-relaxed">
            Esta página e o aplicativo usam apenas cookies e identificadores essenciais para o
            funcionamento (manter você logado e lembrar preferências). Não usamos cookies de publicidade.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">10. Alterações desta política</h2>
          <p className="text-gray-400 leading-relaxed">
            Esta política pode ser atualizada. A versão vigente é sempre a publicada nesta página, com a
            data da última atualização. Mudanças relevantes serão comunicadas pelo aplicativo ou por
            e-mail.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">11. Contato</h2>
          <p className="text-gray-400 leading-relaxed">
            Para dúvidas sobre privacidade e para exercer os seus direitos, fale com o suporte pelo
            WhatsApp (31) 98413-2145 ou pelo e-mail ronilsonaugustomg@gmail.com.
          </p>
        </section>
      </div>
    </main>
  );
}
