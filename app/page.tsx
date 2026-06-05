"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'react-feather';

// ============================================
// CONSTANTES
// ============================================
const CTA_URL = "https://fluxo-azul-new.vercel.app/";

// ============================================
// COMPONENTE: HEADER/NAVEGAÇÃO
// ============================================
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = ['Benefícios', 'Calculadora', 'Preços', 'Depoimentos', 'FAQ'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-gray-800 px-4 md:px-6 py-4 flex justify-between items-center"
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="text-xl md:text-2xl font-bold tracking-tighter text-[#00f5d4]"
      >
        ⚡ Fluxo Azul
      </motion.div>

      {/* Links de Navegação (Desktop) */}
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
        {navLinks.map((link) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            whileHover={{ color: '#00f5d4' }}
            className="hover:text-[#00f5d4] transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            {link}
          </motion.a>
        ))}
      </div>

      {/* Menu Mobile (Hamburguer) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden flex flex-col gap-1.5 focus:outline-none"
      >
        <motion.div
          animate={{ rotate: mobileMenuOpen ? 45 : 0, y: mobileMenuOpen ? 8 : 0 }}
          className="w-6 h-0.5 bg-[#00f5d4]"
        />
        <motion.div
          animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
          className="w-6 h-0.5 bg-[#00f5d4]"
        />
        <motion.div
          animate={{ rotate: mobileMenuOpen ? -45 : 0, y: mobileMenuOpen ? -8 : 0 }}
          className="w-6 h-0.5 bg-[#00f5d4]"
        />
      </motion.button>

      {/* CTA Button */}
      <motion.a
        href={CTA_URL}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="hidden sm:block bg-[#00f5d4] text-black px-4 md:px-6 py-2 rounded-lg font-bold transition-all cursor-pointer text-sm md:text-base"
      >
        Testar Grátis ⚡
      </motion.a>

      {/* Menu Mobile */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : -20 }}
        transition={{ duration: 0.3 }}
        className={`md:hidden absolute top-full left-0 right-0 bg-[#050505] border-b border-gray-800 ${
          mobileMenuOpen ? 'flex' : 'hidden'
        }`}
      >
        <div className="w-full flex flex-col gap-1 p-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 text-gray-400 hover:text-[#00f5d4] hover:bg-[#111] rounded transition-colors text-sm"
            >
              {link}
            </a>
          ))}
          <a
            href={CTA_URL}
            className="px-4 py-2 mt-2 bg-[#00f5d4] text-black font-bold rounded transition-all text-sm text-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            Testar Grátis ⚡
          </a>
        </div>
      </motion.div>
    </motion.nav>
  );
}

// ============================================
// COMPONENTE: HERO SECTION
// ============================================
function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-6 text-center min-h-screen flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Transforme sua operação em uma{' '}
          <span className="text-[#00f5d4]">máquina de vendas e gestão</span>{' '}
          com o Ecossistema Azul.
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-xl text-gray-400 max-w-3xl mx-auto mb-10"
      >
        Fluxo financeiro, agendamento inteligente e IA de vendas em um só lugar. Pare de
        perder dinheiro e comece a escalar seu negócio hoje mesmo.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <a
          href={CTA_URL}
          className="inline-block bg-[#00f5d4] text-black px-6 sm:px-10 py-3 sm:py-5 rounded-xl font-bold text-base sm:text-lg hover:bg-white transition-all transform hover:scale-105"
        >
          Começar com 14 dias grátis — Sem cartão
        </a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-20"
      >
        <ChevronDown className="mx-auto text-[#00f5d4]" size={32} />
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO O PROBLEMA
// ============================================
function ProblemSection() {
  const painPoints = [
    {
      icon: "😰",
      title: "Vergonha de cobrar",
      desc: "Você presta um serviço de qualidade, mas trava na hora de pedir o pagamento para não estragar o relacionamento."
    },
    {
      icon: "🗑️",
      title: "Desorganização total",
      desc: "Agenda furada e clientes esquecidos. Você perde tempo caçando informações entre WhatsApp, cadernos e memória."
    },
    {
      icon: "💸",
      title: "Dinheiro invisível",
      desc: "Você trabalha muito, mas o caixa não fecha. A falta de controle financeiro faz seu dinheiro sumir sem explicação."
    },
    {
      icon: "⚠️",
      title: "Insegurança operacional",
      desc: "Medo de errar na comunicação ou ter problemas jurídicos por cobrar da forma errada. Você prefere perder dinheiro a arriscar."
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Grid 2 Colunas */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Coluna Esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Você sabe quanto está <span className="text-[#00f5d4]">perdendo?</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Todo microempreendedor já passou por isso: agenda bagunçada, clientes que esquecem de pagar e a sensação de que, apesar de todo o trabalho, o lucro simplesmente não aparece.
            </p>

            <motion.a
              href={CTA_URL}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#00f5d4] text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-white transition-all"
            >
              Resolver agora →
            </motion.a>
          </motion.div>

          {/* Coluna Direita - Cards Verticais */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {painPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ x: 8, borderColor: '#00f5d4' }}
                className="p-6 rounded-xl border border-gray-800 bg-gray-900/50 hover:bg-gray-900 transition-all flex gap-4"
              >
                {/* Ícone */}
                <div className="text-4xl flex-shrink-0 pt-1">
                  {point.icon}
                </div>

                {/* Conteúdo */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO COMO FUNCIONA
// ============================================
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Organize sua Agenda",
      desc: "Use a Agenda Azul para centralizar seus compromissos e nunca mais perder uma oportunidade ou agendamento.",
      icon: "📅"
    },
    {
      number: "02",
      title: "Gestão Inteligente",
      desc: "Com o Fluxo Azul, cadastre seus clientes e tenha visibilidade total do seu financeiro e contas a receber.",
      icon: "💼"
    },
    {
      number: "03",
      title: "Vendas Automatizadas",
      desc: "O Assistente Azul cria os scripts ideais para cada cliente. Você só revisa e envia com um clique.",
      icon: "🤖"
    },
    {
      number: "04",
      title: "Receba e Cresça",
      desc: "Cliente pagou? Marque no dashboard, veja seu caixa atualizar e foque no que realmente importa: crescer o seu negócio.",
      icon: "📈"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-[#00f5d4] font-semibold text-sm tracking-widest uppercase mb-4"
        >
          — COMO FUNCIONA
        </motion.p>

        {/* Título Principal */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Sua operação em harmonia em <span className="text-[#00f5d4]">4 passos</span>
        </motion.h2>

        {/* Grid de Passos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -5, borderColor: '#00f5d4' }}
              className="p-8 border border-gray-800 rounded-2xl bg-[#0a0a0a] hover:bg-[#111] transition-all flex flex-col relative"
            >
              {/* Número do Passo */}
              <div className="absolute top-4 right-4 text-4xl font-bold text-[#00f5d4]/20">
                {step.number}
              </div>

              {/* Ícone */}
              <div className="text-5xl mb-6">{step.icon}</div>

              {/* Título do Passo */}
              <h3 className="text-xl font-bold mb-4 text-white pr-8">{step.title}</h3>

              {/* Descrição */}
              <p className="text-gray-400 leading-relaxed text-sm flex-grow">
                {step.desc}
              </p>

              {/* Indicador de Sequência */}
              {idx < steps.length - 1 && (
                <div className="mt-6 pt-6 border-t border-gray-800/50">
                  <div className="text-xs text-gray-600 font-semibold">→ Próximo passo</div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO ECOSSISTEMA (3 EM 1)
// ============================================
function EcosystemSection() {
  const pillars = [
    {
      title: "Fluxo Azul",
      subtitle: "Cérebro Financeiro",
      desc: "Controle total do seu caixa, gestão de clientes e saúde das suas dívidas em um dashboard intuitivo.",
      icon: "💰"
    },
    {
      title: "Agenda Azul",
      subtitle: "Braço Operacional",
      desc: "Agendamento inteligente para você eliminar buracos na sua agenda e aumentar sua taxa de ocupação.",
      icon: "📅"
    },
    {
      title: "Assistente Azul",
      subtitle: "Inteligência de Vendas",
      desc: "IA de alta conversão que cria campanhas, monitora status em tempo real e escreve scripts de venda para você.",
      icon: "🤖"
    }
  ];

  return (
    <section id="benefícios" className="py-20 px-6">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16"
      >
        O Ecossistema Azul: <span className="text-[#00f5d4]">3 em 1</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{ borderColor: '#00f5d4', y: -5 }}
            className="p-8 border border-gray-800 rounded-2xl bg-[#0a0a0a] transition-all cursor-pointer"
          >
            <div className="text-5xl mb-4">{pillar.icon}</div>
            <h3 className="text-2xl font-bold mb-2 text-[#00f5d4]">{pillar.title}</h3>
            <p className="text-sm text-gray-500 mb-4 font-semibold uppercase tracking-widest">
              {pillar.subtitle}
            </p>
            <p className="text-gray-400 leading-relaxed">{pillar.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: CALCULADORA DE IMPACTO
// ============================================
function ImpactCalculator() {
  const [faturamento, setFaturamento] = useState(15000);
  const [inadimplencia, setInadimplencia] = useState(0.20); // 20%

  // Cálculo de Prejuízo Anual
  const prejuizoAnual = faturamento * inadimplencia * 12;
  
  // Preço do Ecossistema Azul Premium (referência)
  const ecossistemaPremium = 147.90;
  
  // Quantos meses de Ecossistema
  const mesesEcossistema = Math.floor(prejuizoAnual / ecossistemaPremium);
  
  // Potencial de recuperação (60%)
  const recuperacaoPotencial = prejuizoAnual * 0.60;

  return (
    <section id="calculadora" className="py-20 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Motor de Convicção
        </h2>
        <p className="text-center text-gray-400 mb-12 text-lg">
          Descubra quanto você está perdendo por inadimplência
        </p>

        <div className="p-6 md:p-10 bg-[#111] rounded-3xl border border-gray-800">
          {/* Sliders */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-12 mb-10">
            {/* Slider 1: Faturamento */}
            <div>
              <label className="text-gray-400 font-semibold mb-4 block">
                Seu Faturamento Mensal
              </label>
              <p className="text-3xl font-bold text-[#00f5d4] mb-6">
                R$ {faturamento.toLocaleString('pt-BR')}
              </p>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={faturamento}
                onChange={(e) => setFaturamento(Number(e.target.value))}
                className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00f5d4]"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-2">
                <span>R$ 1k</span>
                <span>R$ 50k</span>
              </div>
            </div>

            {/* Slider 2: Inadimplência */}
            <div>
              <label className="text-gray-400 font-semibold mb-4 block">
                Taxa de Inadimplência
              </label>
              <p className="text-3xl font-bold text-[#00f5d4] mb-6">
                {(inadimplencia * 100).toFixed(0)}%
              </p>
              <input
                type="range"
                min="0.05"
                max="0.50"
                step="0.01"
                value={inadimplencia}
                onChange={(e) => setInadimplencia(Number(e.target.value))}
                className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00f5d4]"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-2">
                <span>5%</span>
                <span>50%</span>
              </div>
            </div>
          </div>

          {/* Resultado Principal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-gradient-to-r from-[#00f5d4]/10 to-[#0a0a0a] rounded-2xl border border-[#00f5d4]/30 mb-8"
          >
            <p className="text-gray-500 text-sm mb-2">Prejuízo Anual Estimado</p>
            <p className="text-5xl font-bold text-[#00f5d4] mb-6">
              R$ {prejuizoAnual.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>

            {/* Gancho de Autoridade */}
            <p className="text-gray-300 text-lg mb-4">
              Este valor pagaria <span className="font-bold text-[#00f5d4]">{mesesEcossistema} meses</span> do nosso Ecossistema Premium.
            </p>

            {/* Reforço */}
            <div className="border-t border-[#00f5d4]/20 pt-4">
              <p className="text-gray-400 text-base">
                Com o Ecossistema Azul, você poderia recuperar até <span className="font-bold text-[#00f5d4]">R$ {recuperacaoPotencial.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> anualmente.
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-8"
          >
            <a
              href={CTA_URL}
              className="inline-block bg-[#00f5d4] text-black px-8 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-white transition-all transform hover:scale-105"
            >
              Estancar prejuízo agora
            </a>
          </motion.div>

          {/* Rodapé Educativo */}
          <p className="text-center text-gray-500 text-xs italic">
            Como calculamos: Aplicamos sua taxa de inadimplência sobre o faturamento mensal e projetamos o impacto anual considerando que 60% poderia ser recuperado com nossa metodologia.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO DE FUNCIONALIDADES
// ============================================
function FeaturesSection() {
  const features = [
    {
      title: "Agenda Azul Inteligente",
      desc: "Centralize todos os seus compromissos e agendamentos. Nunca mais perca uma oportunidade de venda por falta de organização.",
      icon: "📅"
    },
    {
      title: "Dashboard de Saúde Financeira",
      desc: "Visualize em tempo real o que entra e o que sai. Tenha o controle total do seu caixa e recupere valores esquecidos.",
      icon: "💰"
    },
    {
      title: "Assistente de Vendas (IA)",
      desc: "Crie scripts de venda personalizados com inteligência artificial. O Assistente Azul escreve, você revisa e envia.",
      icon: "🤖"
    },
    {
      title: "Lembretes Humanizados",
      desc: "Prepare mensagens gentis e profissionais com link Pix embutido. Você envia com um clique, sem qualquer constrangimento.",
      icon: "💬"
    },
    {
      title: "Gestão de Clientes 360º",
      desc: "Histórico completo, status de pagamentos e dados organizados. Saiba exatamente quem está em dia e quem precisa de um toque.",
      icon: "👥"
    },
    {
      title: "Operação Blindada",
      desc: "Segurança total para sua empresa. Você decide o envio e mantém a conformidade com as normas, protegendo sua marca e sua reputação.",
      icon: "🛡️"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-[#00f5d4] font-semibold text-sm tracking-widest uppercase mb-4"
        >
          — FUNCIONALIDADES
        </motion.p>

        {/* Título Principal */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          O Ecossistema definitivo para o <span className="text-[#00f5d4]">microempreendedor</span>
        </motion.h2>

        {/* Subtítulo Descritivo */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-400 text-lg max-w-3xl mx-auto mb-16"
        >
          Tudo o que você precisa para gerir, vender e escalar sem complicações.
        </motion.p>

        {/* Grid de Funcionalidades */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              whileHover={{ y: -8, borderColor: '#00f5d4' }}
              className="p-8 border border-gray-800 rounded-2xl bg-[#111] hover:bg-[#1a1a1a] transition-all flex flex-col"
            >
              {/* Ícone */}
              <div className="text-5xl mb-6">{feature.icon}</div>

              {/* Título da Funcionalidade */}
              <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>

              {/* Descrição */}
              <p className="text-gray-400 leading-relaxed text-sm flex-grow">
                {feature.desc}
              </p>

              {/* Indicador Visual */}
              <div className="mt-6 pt-6 border-t border-gray-800/50">
                <div className="w-full h-1 bg-gradient-to-r from-[#00f5d4]/0 via-[#00f5d4] to-[#00f5d4]/0 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO DE CONFIANÇA (DIFERENCIAL PREMIUM)
// ============================================
function TrustSection() {
  const benefits = [
    {
      title: "Consultoria Estratégica",
      desc: "1 hora de treinamento exclusivo para configurar sua operação e garantir total autonomia."
    },
    {
      title: "Inteligência de Crescimento",
      desc: "Dashboards avançados e scripts de venda otimizados para maximizar seus resultados."
    },
    {
      title: "Suporte VIP Prioritário",
      desc: "Atendimento dedicado durante seu onboarding. Sua dúvida tem prioridade na nossa fila de suporte, garantindo agilidade total no seu início."
    },
    {
      title: "Diretório Premium",
      desc: "Destaque sua marca em nosso diretório exclusivo. Conecte-se com outros empreendedores de elite e amplie sua rede de negócios."
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#0a0a0a] border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00f5d4]">Diferencial Premium</span>
          </h2>
          <p className="text-xl text-gray-400">
            Não vendemos apenas software, entregamos o caminho para o seu resultado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="p-8 rounded-2xl border border-gray-800 hover:border-[#00f5d4]/50 bg-[#111] transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#00f5d4]/10 flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-[#00f5d4] rounded-full"></div>
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: TABELA DE PREÇOS
// ============================================
function PricingSection() {
  const plans = [
    {
      name: "Trial",
      price: "R$ 0",
      period: "/14 dias — sem cartão",
      badge: "📈",
      badgeText: "",
      features: [
        "Até 5 clientes",
        "Cobranças ilimitadas",
        "Mensagens WhatsApp + Pix",
        "Dashboard de Performance",
        "Health Score de Dívidas"
      ],
      cta: "Começar a Operar (Trial)",
      highlight: false
    },
    {
      name: "Pro",
      price: "R$ 69,90",
      period: "/mês — escolha um módulo",
      badge: "🚀",
      badgeText: "MAIS POPULAR",
      features: [
        "Clientes ILIMITADOS",
        "Módulo Único: Fluxo OU Agenda",
        "Assistente Azul: Funcionalidades essenciais de Recuperação",
        "Painel de Vitórias (Contador)",
        "Suporte Geral 9h-18h"
      ],
      cta: "Ativar Fluxo ou Agenda Azul",
      highlight: false
    },
    {
      name: "Business",
      price: "R$ 97,90",
      period: "/mês",
      badge: "💎",
      badgeText: "RECOMENDADO CRESCIMENTO",
      features: [
        "COMBO MASTER: Fluxo + Agenda",
        "Exportação PDF Profissional",
        "Customização de Logo (Marca)",
        "Assistente Azul: Módulo Completo de Vendas + Follow-up Inteligente",
        "Backup Semanal Automático",
        "Agendamento Inteligente"
      ],
      cta: "Pagar e Validar",
      highlight: false
    },
    {
      name: "Premium",
      price: "R$ 147,90",
      period: "/mês",
      badge: "👑",
      badgeText: "ELITE DO CRESCIMENTO",
      features: [
        "COMBO PREMIUM: Tudo Liberado",
        "Assistente Azul: IA de Vendas de Alta Conversão",
        "Inteligência de Vendas, Campanhas e Monitoramento em Tempo Real",
        "Gerador de Conteúdo para Status & Scripts de Venda IA",
        "Inteligência de Crescimento: Dashboards Avançados e Disparos Segmentados",
        "Consultoria Estratégica de Implantação (Setup)",
        "Suporte VIP Prioritário (Onboarding)",
        "Agendamento Inteligente PREMIUM",
        "Acesso Exclusivo ao Diretório Premium"
      ],
      cta: "Ativar Assistente Azul Premium",
      highlight: true
    }
  ];

  return (
    <section id="preços" className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Escada de Valor
        </h2>
        <p className="text-center text-gray-400 mb-16 text-lg">
          Escolha o plano perfeito para sua empresa
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-2xl border transition-all flex flex-col ${
                plan.highlight
                  ? 'bg-gradient-to-br from-[#00f5d4]/10 to-[#0a0a0a] border-[#00f5d4] shadow-lg shadow-[#00f5d4]/20'
                  : 'bg-[#111] border-gray-800 hover:border-gray-700'
              }`}
            >
              {/* Badge & Badge Text */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{plan.badge}</span>
                {plan.badgeText && (
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    plan.highlight
                      ? 'bg-[#00f5d4]/20 text-[#00f5d4]'
                      : 'bg-gray-800/50 text-gray-300'
                  }`}>
                    {plan.badgeText}
                  </span>
                )}
              </div>

              {/* Plan Name */}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>

              {/* Price */}
              <div className="mb-4">
                <span className="text-4xl font-bold text-[#00f5d4]">{plan.price}</span>
                <span className="text-gray-500 text-xs ml-2">{plan.period}</span>
              </div>

              <div className="border-t border-gray-800 my-6"></div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                    <span className="text-[#00f5d4] font-bold mt-1 flex-shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={CTA_URL}
                className={`block text-center py-3 px-4 rounded-lg font-bold transition-all ${
                  plan.highlight
                    ? 'bg-[#00f5d4] text-black hover:bg-white'
                    : 'border border-gray-700 text-gray-300 hover:border-[#00f5d4] hover:text-[#00f5d4]'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-500 text-sm italic mt-12"
        >
          Sua empresa no topo: Do controle financeiro à IA de vendas. Cancele quando quiser, sem contratos abusivos.
        </motion.p>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEGURANÇA E CONFORMIDADE
// ============================================
function SecurityComplianceSection() {
  const pillars = [
    {
      title: "Controle Humano",
      desc: "Seja no Fluxo, na Agenda ou nas campanhas do Assistente Azul, a palavra final é sempre sua. Tecnologia que assiste, não que substitui.",
      icon: "🛡️"
    },
    {
      title: "Conformidade Ética",
      desc: "Proteção integrada em todo o ecossistema: envios respeitam horários comerciais e mantêm linguagem profissional, preservando a reputação da sua marca contra abusos.",
      icon: "⚖️"
    },
    {
      title: "LGPD Compliant",
      desc: "Arquitetura de dados segura: Do seu financeiro aos scripts de venda, todos os dados são protegidos conforme a Lei Geral de Proteção de Dados.",
      icon: "🔐"
    },
    {
      title: "Custo do Silêncio",
      desc: "Você decide o que enviar e quando. Sem surpresas, sem contratos abusivos.",
      icon: "✨"
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#0a0a0a] border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Título Principal */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="text-[#00f5d4]">Operação Blindada.</span> Segurança total para o seu negócio.
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-gray-400 text-lg max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          O Ecossistema Azul não é um automatizador de spams, é um braço estratégico do seu negócio. Você mantém o controle, a ética e a conformidade legal em cada interação.
        </motion.p>

        {/* Grid de Pilares */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8, borderColor: '#00f5d4' }}
              className="p-8 border border-gray-800 rounded-2xl bg-[#111] hover:bg-[#1a1a1a] transition-all flex flex-col"
            >
              {/* Ícone */}
              <div className="text-5xl mb-6">{pillar.icon}</div>

              {/* Título do Pilar */}
              <h3 className="text-xl font-bold mb-4 text-white">{pillar.title}</h3>

              {/* Descrição */}
              <p className="text-gray-400 leading-relaxed text-sm flex-grow">
                {pillar.desc}
              </p>

              {/* Linha decorativa inferior */}
              <div className="mt-6 pt-6 border-t border-gray-800/50">
                <div className="w-full h-1 bg-gradient-to-r from-[#00f5d4]/0 via-[#00f5d4] to-[#00f5d4]/0 rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action Final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6 text-lg">
            Pronto para operação sem riscos e com total conformidade?
          </p>
          <a
            href={CTA_URL}
            className="inline-block bg-[#00f5d4] text-black px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-white transition-all transform hover:scale-105"
          >
            Começar com 14 dias grátis — Sem riscos
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO DE DEPOIMENTOS
// ============================================
function TestimonialsSection() {
  const testimonials = [
    {
      initials: "AP",
      name: "Ana Paula",
      role: "Esteticista — BH/MG",
      text: "O Fluxo Azul transformou minha gestão financeira, mas o Assistente Azul foi o diferencial. Ele escreve os scripts de venda que meus clientes amam. Recuperei R$ 2.300 no primeiro mês com a automação de cobrança!",
      gradient: "from-[#00f5d4]/10 to-transparent"
    },
    {
      initials: "RS",
      name: "Roberto Silva",
      role: "Mecânico — Oficina própria",
      text: "A Agenda Azul acabou com os buracos na minha agenda. O sistema organiza tudo e o Fluxo Azul garante que eu saiba exatamente o que entra e sai. Simples, rápido e muito eficiente.",
      gradient: "from-[#00f5d4]/10 to-transparent"
    },
    {
      initials: "MC",
      name: "Mariana Costa",
      role: "Advogada — Escritório solo",
      text: "Eu não tinha visibilidade do meu caixa. Com o dashboard do Fluxo Azul descobri R$ 4.500 em atraso. Agora, uso o Assistente Azul para monitorar status e manter meus contratos em dia. Essencial para quem trabalha sozinho.",
      gradient: "from-[#00f5d4]/10 to-transparent"
    }
  ];

  return (
    <section id="depoimentos" className="py-20 px-6 bg-[#0a0a0a] border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-[#00f5d4] font-semibold text-sm tracking-widest uppercase mb-4"
        >
          — DEPOIMENTOS
        </motion.p>

        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Quem usa, não consegue mais parar
        </motion.h2>

        {/* Grid de Depoimentos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -5, borderColor: '#00f5d4' }}
              className={`p-8 rounded-2xl border border-gray-800 bg-gradient-to-br ${testimonial.gradient} bg-[#111] transition-all flex flex-col`}
            >
              {/* Estrelas */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-xl">★</span>
                ))}
              </div>

              {/* Texto do Depoimento */}
              <p className="text-gray-300 leading-relaxed mb-8 flex-grow text-sm">
                "{testimonial.text}"
              </p>

              {/* Rodapé com Avatar + Nome + Cargo */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-800">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00f5d4] to-[#00d4a8] flex items-center justify-center flex-shrink-0">
                  <span className="text-black font-bold text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: FAQ AMPLIADO
// ============================================
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "O sistema envia mensagens automaticamente?",
      a: "Não. O Fluxo Azul prepara a mensagem para você, mas você tem controle total do envio. Você fica no comando de cada comunicação com seus clientes."
    },
    {
      q: "É seguro? Vocês cumprem LGPD?",
      a: "Sim! Somos 100% LGPD compliant. Todos os dados são criptografados e protegidos com os padrões mais rigorosos de segurança da indústria."
    },
    {
      q: "Preciso saber de tecnologia para usar?",
      a: "Não. A Fluxo Azul é intuitiva e plug-and-play. Se contratar o Premium, oferecemos suporte de implantação passo a passo para deixar tudo pronto para você."
    },
    {
      q: "Tem garantia?",
      a: "Claro! Oferecemos 14 dias de teste completamente grátis, sem compromisso. Se não gostar, cancela sem perder nada."
    },
    {
      q: "Como funciona a Consultoria Premium?",
      a: "Ao assinar o plano Premium, você garante 1 hora de treinamento exclusivo. Nosso time te ensina, passo a passo, como dominar o Fluxo Azul, a Agenda Azul e o Assistente Azul. Você aprenderá a configurar sua operação de forma eficiente para ganhar escala e autonomia total no uso das ferramentas."
    },
    {
      q: "Posso migrar de plano conforme minha empresa cresce?",
      a: "Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. Sua faturação será ajustada proporcionalmente."
    },
    {
      q: "Como funciona o pagamento após o trial?",
      a: "Após os 14 dias, você escolhe o plano ideal e paga via Pix mensalmente. O processo é simples e direto pelo WhatsApp. Não há cobrança automática — você renova quando quiser."
    }
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-[#0a0a0a]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Dúvidas Frequentes
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Tudo que você precisa saber sobre a Fluxo Azul
        </p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="border border-gray-800 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 flex justify-between items-center hover:bg-[#111] transition-colors text-left"
              >
                <span className="font-semibold text-lg">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} className="text-[#00f5d4]" />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{ height: openIndex === idx ? 'auto' : 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden bg-[#0a0a0a]"
              >
                <p className="p-6 pt-0 text-gray-400 leading-relaxed">{faq.a}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: SEÇÃO DE FECHAMENTO (CTA FINAL)
// ============================================
function ClosingSection() {
  return (
    <section className="py-20 px-6 bg-[#0a0a0a] border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Seu dinheiro está esperando por <span className="text-[#00f5d4]">você</span>
        </motion.h2>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl mb-10"
        >
          Comece hoje. 14 dias grátis. Sem cartão de crédito.
        </motion.p>

        {/* Botão CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10"
        >
          <a
            href={CTA_URL}
            className="inline-block bg-[#00f5d4] text-black px-8 sm:px-12 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-white transition-all transform hover:scale-105"
          >
            ⚡ Criar minha conta grátis agora
          </a>
        </motion.div>

        {/* Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <span className="text-[#00f5d4] font-bold">✓</span>
            <span>14 dias grátis</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <span className="text-[#00f5d4] font-bold">✓</span>
            <span>Sem cartão</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <span className="text-[#00f5d4] font-bold">✓</span>
            <span>Cancele quando quiser</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================
// COMPONENTE: FOOTER
// ============================================
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-800 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        {/* Grid 3 Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo (Esquerda) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
            <div className="text-2xl font-bold tracking-tighter text-[#00f5d4]">
              ⚡ Fluxo Azul
            </div>
          </motion.div>

          {/* Texto Copyright (Centro) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-gray-400 text-sm md:text-base">
              © 2026 Ecossistema Azul. Conta no Azul, Empresa no Topo.
            </p>
          </motion.div>

          {/* Link (Direita) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <a
              href={CTA_URL}
              className="text-[#00f5d4] font-semibold hover:underline transition-all inline-flex items-center gap-2 text-sm md:text-base"
            >
              💬 Ainda tem dúvidas? Fale direto com o fundador
            </a>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}


// ============================================
// COMPONENTE PRINCIPAL: LANDING PAGE
// ============================================
export default function LandingPage() {
  return (
    <main className="bg-[#050505] text-gray-100 overflow-x-hidden selection:bg-[#00f5d4] selection:text-black">
      <Header />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <EcosystemSection />
      <ImpactCalculator />
      <FeaturesSection />
      <TrustSection />
      <PricingSection />
      <SecurityComplianceSection />
      <TestimonialsSection />
      <FAQSection />
      <ClosingSection />
      <Footer />
    </main>
  );
}