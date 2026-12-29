"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "react-feather";

// O app não lê parâmetro de plano/cadastro na URL: os CTAs levam à tela de
// acesso/cadastro do app, e o plano é escolhido lá dentro.
const CTA_URL = "https://fluxo-azul-new.vercel.app/";

const dores = [
  { icon: "🗓️", title: "A paciente falta e o horário fica vazio", text: "Sem confirmação organizada, a falta só aparece na hora do atendimento — e aquele horário, que poderia ter sido de outra paciente, vira prejuízo." },
  { icon: "📦", title: "O pacote vendido se perde no controle", text: "Quantas sessões a paciente já fez? Quantas ainda restam? Quando o pacote fica na planilha, no caderno ou na memória, a clínica perde o fio da meada." },
  { icon: "💸", title: "A parcela vence e ninguém cobra a tempo", text: "Pacote parcelado sem acompanhamento vira parcela esquecida. Cobrar depois, sem registro do que já foi pago, é constrangedor para você e para a paciente." },
];

const modulos = [
  { icon: "💰", name: "Fluxo", tag: "Pacotes e pagamentos", text: "O financeiro da clínica em um só lugar: pacotes vendidos, sessões realizadas e restantes, parcelas pagas e a vencer, e quem está em atraso.", items: ["Pacotes e parcelas sob controle", "Cobrança organizada, sem constrangimento", "Visão clara do que entra e do que falta"] },
  { icon: "🗓️", name: "Agenda", tag: "Horários e confirmações", text: "Sua agenda de atendimentos com link de agendamento e confirmação para a paciente, para reduzir faltas e horários vagos.", items: ["Link de agendamento para compartilhar", "Confirmação de presença da paciente", "Menos faltas, menos horários perdidos"] },
  { icon: "💬", name: "Assistente", tag: "Mensagens preparadas", text: "Mensagens prontas para confirmar horário, lembrar a sessão do pacote e cobrar a parcela — você revisa e envia pelo seu WhatsApp.", items: ["Mensagens preparadas, sem robô", "Sem IA: quem fala com a paciente é você", "Você revisa antes de enviar"] },
];

const passos = [
  { title: "Cadastre a paciente", text: "Registre a paciente e o pacote que ela comprou, com sessões e parcelas." },
  { title: "Agende e confirme", text: "Marque as sessões na Agenda e confirme a presença antes do atendimento." },
  { title: "Acompanhe o pacote", text: "Veja sessões feitas e restantes e as parcelas pagas ou em atraso no Fluxo." },
  { title: "Envie a mensagem preparada", text: "O Assistente deixa a mensagem pronta; você revisa e envia pelo seu WhatsApp." },
];

const beneficios = [
  { icon: "✅", title: "Menos faltas", text: "Confirmação de presença organizada para o horário não ficar vazio." },
  { icon: "📦", title: "Pacote sempre em dia", text: "Sessões realizadas e restantes visíveis, sem planilha e sem achismo." },
  { icon: "💳", title: "Parcela sob controle", text: "Quem pagou, quem vence e quem atrasou — em um só lugar." },
  { icon: "💬", title: "Mensagem sem robô", text: "Texto preparado para você revisar e enviar. Sem IA falando pela sua clínica." },
  { icon: "📊", title: "Financeiro da clínica", text: "Entradas, saídas e resultado do mês sem fechar o dia na calculadora." },
  { icon: "📱", title: "Funciona no celular", text: "Acompanhe agenda, pacotes e pagamentos de onde você estiver." },
];

const planos = [
  { name: "Trial", price: "R$ 0", period: "/14 dias", desc: "Teste grátis por 14 dias, sem cartão. Sem compromisso, cancele quando quiser.", features: ["Acesso a todos os módulos", "Até 5 pacientes", "Fluxo + Agenda + Assistente", "Sem cartão de crédito"], cta: "Começar teste grátis", destaque: false },
  { name: "Pro", price: "R$ 69,90", period: "/mês", desc: "Um módulo para organizar a clínica: Fluxo ou Agenda.", features: ["Pacientes ilimitadas", "1 módulo: Fluxo ou Agenda", "Mensagens preparadas para WhatsApp", "Suporte por e-mail"], cta: "Assinar o Pro", destaque: false },
  { name: "Business", price: "R$ 97,90", period: "/mês", desc: "O combo Fluxo + Agenda: pacotes, pagamentos e horários trabalhando juntos.", features: ["Pacientes ilimitadas", "Combo: Fluxo + Agenda", "Mensagens preparadas para WhatsApp", "Suporte prioritário"], cta: "Assinar o Business", destaque: true },
  { name: "Premium", price: "R$ 147,90", period: "/mês", desc: "O ecossistema completo para a clínica que não quer perder paciente, sessão nem parcela.", features: ["Pacientes ilimitadas", "Todos os módulos: Fluxo + Agenda + Assistente", "Mensagens preparadas para WhatsApp", "Suporte VIP + onboarding personalizado"], cta: "Assinar o Premium", destaque: false },
];

const faqs = [
  { q: "O Fluxo Azul serve para a minha clínica de estética?", a: "Sim. O Fluxo Azul foi reposicionado para clínicas de estética: agenda de atendimentos, controle de pacotes e sessões e acompanhamento de parcelas e pagamentos em um só lugar." },
  { q: "As mensagens são enviadas por robô ou por IA?", a: "Não. Não há robô e não há IA falando com a sua paciente. O Assistente prepara a mensagem — confirmação de horário, lembrete de sessão ou cobrança de parcela — e você revisa e envia pelo seu próprio WhatsApp." },
  { q: "Como funciona o teste grátis?", a: "Você testa por 14 dias, sem cartão de crédito e sem compromisso, com até 5 pacientes e acesso a todos os módulos. Se fizer sentido para a clínica, escolha um plano; se não, é só não continuar." },
  { q: "Posso pagar a mensalidade no Pix?", a: "Não. A assinatura mensal é somente no cartão recorrente, via Mercado Pago — sem Pix mensal. Você pode cancelar quando quiser, sem multa." },
  { q: "Preciso instalar alguma coisa?", a: "Não. O Fluxo Azul funciona no navegador, no computador e no celular, sem instalação." },
  { q: "Meus dados e os das pacientes estão seguros?", a: "Sim. Usamos criptografia de ponta a ponta, backups automáticos e conformidade com a LGPD. Os dados da sua clínica são seus." },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Módulos", href: "#modulos" },
    { label: "Calculadora", href: "#calculadora" },
    { label: "Preços", href: "#precos" },
    { label: "FAQ", href: "#faq" },
  ];
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-800 bg-[#050505]/85 px-4 py-4 backdrop-blur-md md:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tighter text-[#00f5d4] md:text-2xl">⚡ Fluxo Azul</a>
        <div className="hidden gap-8 text-sm font-medium text-gray-400 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="transition-colors hover:text-[#00f5d4]">{l.label}</a>)}
        </div>
        <div className="flex items-center gap-3">
          <a href={CTA_URL} className="hidden rounded-full bg-[#00f5d4] px-5 py-2 text-sm font-bold text-black transition hover:brightness-110 sm:block">Teste grátis</a>
          <button aria-label="Abrir menu" onClick={() => setOpen(!open)} className="flex flex-col gap-1.5 md:hidden">
            <span className="h-0.5 w-6 bg-[#00f5d4]" /><span className="h-0.5 w-6 bg-[#00f5d4]" /><span className="h-0.5 w-6 bg-[#00f5d4]" />
          </button>
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-col gap-3 text-sm text-gray-300 md:hidden">
          {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href={CTA_URL} className="font-bold text-[#00f5d4]">Começar teste grátis</a>
        </div>
      )}
    </nav>
  );
}

function Calculadora() {
  const [faturamento, setFaturamento] = useState(15000);
  const [atraso, setAtraso] = useState(15);
  const perda = (faturamento * atraso) / 100;
  const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  return (
    <section id="calculadora" className="bg-[#0a0a0a] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Quanto a clínica perde com falta, pacote e parcela sem controle?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">Arraste e veja uma estimativa do que fica pelo caminho todo mês entre horários vazios e parcelas atrasadas.</p>
        <div className="mt-10 rounded-3xl border border-gray-800 bg-[#111] p-6 md:p-10">
          <label className="text-sm font-medium text-gray-300">Faturamento mensal da clínica: <span className="font-bold text-[#00f5d4]">{fmt(faturamento)}</span></label>
          <input type="range" min={3000} max={80000} step={1000} value={faturamento} onChange={(e) => setFaturamento(Number(e.target.value))} className="mt-3 w-full accent-[#00f5d4]" />
          <label className="mt-8 block text-sm font-medium text-gray-300">Faltas e parcelas em atraso: <span className="font-bold text-[#00f5d4]">{atraso}%</span></label>
          <input type="range" min={0} max={40} step={1} value={atraso} onChange={(e) => setAtraso(Number(e.target.value))} className="mt-3 w-full accent-[#00f5d4]" />
          <div className="mt-10 grid gap-4 text-center sm:grid-cols-3">
            <div className="rounded-2xl bg-[#1a1a1a] p-5"><p className="text-sm text-gray-400">Perda estimada por mês</p><p className="mt-1 text-2xl font-extrabold text-red-400">{fmt(perda)}</p></div>
            <div className="rounded-2xl bg-[#1a1a1a] p-5"><p className="text-sm text-gray-400">Perda estimada por ano</p><p className="mt-1 text-2xl font-extrabold text-red-400">{fmt(perda * 12)}</p></div>
            <div className="rounded-2xl bg-[#1a1a1a] p-5"><p className="text-sm text-gray-400">Plano Pro</p><p className="mt-1 text-2xl font-extrabold text-[#00f5d4]">R$ 69,90/mês</p></div>
          </div>
          <p className="mt-6 text-center text-xs text-gray-500">Estimativa ilustrativa, com base nos valores que você informou.</p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-[#050505] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-gray-800 bg-[#111]">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-white">
                {f.q}<ChevronDown className={open === i ? "rotate-180 transition" : "transition"} />
              </button>
              {open === i && <p className="px-5 pb-5 text-gray-400">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="bg-[#050505] text-gray-200">
      <Header />
      <section className="px-4 pb-20 pt-36 md:px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-4xl text-center">
          <p className="inline-block rounded-full border border-[#00f5d4]/40 px-4 py-1 text-sm font-medium text-[#00f5d4]">Para clínicas de estética</p>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">A agenda, os pacotes e os pagamentos da sua <span className="text-[#00f5d4]">clínica de estética</span> em um só lugar</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">Menos faltas, pacotes e parcelas sob controle e mensagens preparadas para você revisar e enviar pelo seu WhatsApp — sem robô e sem IA falando com a sua paciente.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={CTA_URL} className="rounded-full bg-[#00f5d4] px-8 py-4 text-lg font-bold text-black transition hover:brightness-110">Começar teste grátis de 14 dias</a>
            <a href="#modulos" className="rounded-full border border-gray-700 px-8 py-4 text-lg font-semibold text-white transition hover:border-[#00f5d4]">Ver os módulos</a>
          </div>
          <p className="mt-4 text-sm text-gray-500">Sem cartão de crédito • Sem compromisso • Cancele quando quiser</p>
          <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-gray-800">
            <video controls playsInline preload="none" className="w-full">
              <source media="(max-width: 768px)" src="/video-fluxo-azul-web-vertical.mp4" type="video/mp4" />
              <source src="/video-fluxo-azul-web-horizontal.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </section>
      <section className="bg-[#0a0a0a] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Você reconhece essas dores na sua clínica?</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {dores.map((d) => (
              <article key={d.title} className="rounded-3xl border border-gray-800 bg-[#111] p-8">
                <p className="text-4xl">{d.icon}</p><h3 className="mt-4 text-xl font-bold text-white">{d.title}</h3><p className="mt-3 text-gray-400">{d.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="modulos" className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Três módulos, uma clínica organizada</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">Fluxo, Agenda e Assistente trabalhando juntos — do agendamento da sessão ao pagamento da parcela.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {modulos.map((m) => (
              <article key={m.name} className="rounded-3xl border border-gray-800 bg-[#111] p-8">
                <p className="text-4xl">{m.icon}</p><h3 className="mt-4 text-2xl font-extrabold text-white">{m.name}</h3><p className="font-medium text-[#00f5d4]">{m.tag}</p><p className="mt-3 text-gray-400">{m.text}</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-300">{m.items.map((item) => <li key={item}>✓ {item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#00f5d4]/40 bg-[#00f5d4]/5 p-8 text-center">
            <h3 className="text-xl font-bold text-white">Mensagens preparadas, sem robô</h3>
            <p className="mt-3 text-gray-400">Nada de robô e nada de IA atendendo a sua paciente. O Assistente deixa a mensagem pronta — confirmação, lembrete de sessão ou cobrança de parcela — e você revisa e envia pelo seu WhatsApp, com a sua voz.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#0a0a0a] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Como funciona na rotina da clínica</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <article key={p.title} className="rounded-3xl border border-gray-800 bg-[#111] p-6">
                <p className="text-sm font-bold text-[#00f5d4]">Passo {i + 1}</p><h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3><p className="mt-2 text-sm text-gray-400">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="beneficios" className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Benefícios para a sua clínica de estética</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {beneficios.map((b) => (
              <article key={b.title} className="rounded-3xl border border-gray-800 bg-[#111] p-8">
                <p className="text-3xl">{b.icon}</p><h3 className="mt-3 text-lg font-bold text-white">{b.title}</h3><p className="mt-2 text-gray-400">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Calculadora />
      <section id="precos" className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold text-white md:text-4xl">Preços simples, sem surpresa</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">Comece com 14 dias grátis, sem cartão. Depois, assinatura mensal somente no cartão recorrente via Mercado Pago — sem Pix mensal. Cancele quando quiser, sem multa.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {planos.map((p) => (
              <article key={p.name} className={p.destaque ? "relative rounded-3xl border-2 border-[#00f5d4] bg-[#111] p-8" : "relative rounded-3xl border border-gray-800 bg-[#111] p-8"}>
                {p.destaque && <p className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#00f5d4] px-3 py-1 text-xs font-bold text-black">Mais escolhido</p>}
                <h3 className="text-xl font-extrabold text-white">{p.name}</h3>
                <p className="mt-4 text-4xl font-extrabold text-white">{p.price}<span className="text-base font-medium text-gray-400">{p.period}</span></p>
                <p className="mt-3 text-sm text-gray-400">{p.desc}</p>
                <ul className="mt-6 space-y-2 text-sm text-gray-300">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
                <a href={CTA_URL} className={p.destaque ? "mt-8 block rounded-full bg-[#00f5d4] px-6 py-3 text-center font-bold text-black transition hover:brightness-110" : "mt-8 block rounded-full border border-gray-700 px-6 py-3 text-center font-bold text-white transition hover:border-[#00f5d4]"}>{p.cta}</a>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">Pagamento da assinatura no cartão recorrente via Mercado Pago. Não trabalhamos com Pix mensal.</p>
        </div>
      </section>
      <section className="bg-[#0a0a0a] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-4xl">🔒</p>
          <h2 className="mt-4 text-3xl font-extrabold text-white">Segurança para você e para as suas pacientes</h2>
          <p className="mt-4 text-gray-400">Criptografia de ponta a ponta, backups automáticos e conformidade com a LGPD. Os dados da sua clínica são seus — e nenhuma mensagem sai sem você revisar e enviar.</p>
        </div>
      </section>
      <Faq />
      <section className="px-4 py-24 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-white md:text-5xl">Pronta para organizar a agenda, os pacotes e os pagamentos da sua clínica?</h2>
          <p className="mt-5 text-lg text-gray-400">Teste o Fluxo Azul grátis por 14 dias, sem cartão, e veja a diferença na rotina da sua clínica de estética.</p>
          <a href={CTA_URL} className="mt-10 inline-block rounded-full bg-[#00f5d4] px-10 py-4 text-lg font-bold text-black transition hover:brightness-110">Começar teste grátis</a>
        </div>
      </section>
      <footer className="border-t border-gray-800 px-4 py-10 md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p><span className="font-bold text-[#00f5d4]">⚡ Fluxo Azul</span> — agenda, pacotes e pagamentos para clínicas de estética.</p>
          <div className="flex gap-6">
            <a href="/privacidade" className="hover:text-[#00f5d4]">Privacidade</a>
            <a href="/termos" className="hover:text-[#00f5d4]">Termos</a>
            <a href={CTA_URL} className="hover:text-[#00f5d4]">Entrar</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
