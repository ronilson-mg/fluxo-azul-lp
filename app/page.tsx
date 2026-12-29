"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "react-feather";

const CTA_URL = "https://fluxo-azul-new.vercel.app/";

const dores = [
  { icon: "🗓️", title: "A paciente falta e o horário fica vazio", text: "Sem confirmação organizada, a falta só aparece na hora do atendimento — e aquele horário, que poderia ter sido de outra paciente, se perde." },
  { icon: "🧾", title: "As parcelas se perdem no controle", text: "Quem já pagou? O que vence esta semana? Quando o controle fica na planilha, no caderno ou na memória, a clínica perde tempo conferindo." },
  { icon: "💸", title: "A parcela vence e passa despercebida", text: "Sem acompanhamento, a parcela vencida vira esquecimento. Com as parcelas organizadas, você enxerga o que está pago, o que vence e o que atrasou." },
];

const modulos = [
  { icon: "📅", name: "Agenda Azul", tag: "Agenda", text: "Sua agenda de atendimentos com confirmação de presença e sinal via Pix para reduzir faltas e horários vazios.", items: ["Horários e serviços da clínica", "Confirmação de presença", "Sinal via Pix com % do serviço"] },
  { icon: "💰", name: "Fluxo Azul", tag: "Financeiro", text: "O financeiro da clínica em um só lugar: parcelas, vencimentos e atrasos organizados para você cobrar sem constrangimento.", items: ["Parcelas pagas, a vencer e em atraso", "Chave Pix na mensagem de cobrança", "Relatórios e saúde financeira"] },
  { icon: "💬", name: "Assistente", tag: "Scripts prontos para revisar", text: "Scripts prontos para você revisar e enviar pelo seu WhatsApp: confirmar horário, lembrar do atendimento e falar da parcela. Nada é enviado automaticamente: você revisa e envia pelo seu WhatsApp.", items: ["Scripts prontos para revisar", "Você revisa antes de enviar", "Envio pelo seu WhatsApp"] },
];

const passos = [
  { title: "Cadastre a paciente", text: "Registre a paciente e as parcelas combinadas, com valores e vencimentos." },
  { title: "Organize a agenda", text: "Marque os atendimentos na Agenda e confirme a presença antes do horário." },
  { title: "Acompanhe as parcelas", text: "Veja as parcelas pagas, as que vencem e as que estão em atraso no Fluxo." },
  { title: "Revise e envie o script", text: "Escolha um script pronto, revise o texto e envie pelo seu WhatsApp. Nada é enviado automaticamente." },
];

const beneficios = [
  { icon: "✅", title: "Menos faltas", text: "Confirmação de presença organizada para o horário não ficar vazio." },
  { icon: "🧾", title: "Parcelas organizadas", text: "Parcelas pagas, a vencer e em atraso visíveis em um só lugar." },
  { icon: "💳", title: "Vencimento sob controle", text: "Quem pagou, quem vence e quem atrasou — sem conferir planilha." },
  { icon: "💬", title: "Scripts prontos para revisar", text: "Texto pronto para você revisar e enviar. Nada é enviado automaticamente: você revisa e envia pelo seu WhatsApp." },
  { icon: "📊", title: "Financeiro da clínica", text: "Recebimentos, parcelas a vencer, atrasos e saúde financeira sem fechar o dia na calculadora." },
  { icon: "📱", title: "Funciona no celular", text: "Acompanhe agenda e parcelas de onde você estiver." },
];

const planos = [
  { name: "Trial", icon: "⚡", badge: "Comece aqui", price: "R$ 0", period: "/14 dias", desc: "Teste a clínica organizada por 14 dias, sem cartão e sem compromisso.", features: ["Agenda + Fluxo + scripts do Assistente", "Até 5 clientes cadastrados", "Horários, serviços e confirmação de presença", "Parcelas, vencimentos e chave Pix na mensagem", "Scripts prontos para revisar e enviar no WhatsApp"] },
  { name: "Pro", icon: "👑", badge: "Um módulo", price: "R$ 69,90", period: "/mês", desc: "Para quem quer resolver primeiro a agenda ou primeiro as parcelas.", features: ["Agenda OU Fluxo — você escolhe 1 módulo", "Clientes ilimitados", "Recuperação: scripts de cobrança prontos", "Painel e relatórios do módulo escolhido", "Indique e Ganhe (Pro, Business e Premium): 30 dias uma única vez por assinante pagante, não acumula"] },
  { name: "Business", icon: "🚀", badge: "⭐ Mais popular", price: "R$ 97,90", period: "/mês", desc: "O combo da clínica: agenda confirmada, parcelas organizadas e scripts para vender e recuperar.", features: ["Agenda + Fluxo + Assistente completo", "Clientes ilimitados", "Reativação, follow-up de orçamentos e campanhas", "Sua logo nos links e exportação CSV", "Relatórios e saúde financeira da clínica", "Indique e Ganhe (Pro, Business e Premium): 30 dias uma única vez por assinante pagante, não acumula"] },
  { name: "Premium", icon: "💎", badge: "💎 Recomendado crescimento", price: "R$ 147,90", period: "/mês", desc: "Tudo do Business + sua clínica anunciada para empresários numa rede só de clientes Premium.", features: ["💎 Diretório Premium: anuncie sua clínica para empresários", "Exclusivo Premium: só clientes Premium anunciam e são vistos na rede", "Tudo do Business: Agenda + Fluxo + Assistente", "Suporte prioritário no WhatsApp", "Sugerir função direto para o time técnico", "Indique e Ganhe (Pro, Business e Premium): 30 dias uma única vez por assinante pagante, não acumula"] },
];

const faqs = [
  { q: "O Fluxo Azul serve para a minha clínica de estética?", a: "Sim. O Fluxo Azul foi feito para clínicas de estética que querem organizar a agenda, confirmar presença e acompanhar as parcelas das pacientes em um só lugar." },
  { q: "Os scripts são escritos por IA?", a: "Os scripts do Assistente são textos prontos para você revisar e enviar pelo seu WhatsApp — nada é enviado automaticamente. No Fluxo, há ainda um gerador opcional de mensagem de cobrança." },
  { q: "Como funciona o teste grátis?", a: "Você testa por 14 dias, sem cartão: Agenda + Fluxo + scripts do Assistente, com até 5 clientes. Depois, escolha Pro (1 módulo), Business (combo completo) ou Premium (combo + Diretório Premium)." }, { q: "O que é o Diretório Premium?", a: "É a rede exclusiva de clientes Premium: só quem assina o Premium anuncia a própria clínica e é visto por outros empresários Premium. Não está incluído no Trial, Pro ou Business." },
  { q: "Posso pagar a mensalidade no Pix?", a: "Não. A assinatura mensal é somente no cartão recorrente." },
  { q: "Preciso instalar alguma coisa?", a: "Não. O Fluxo Azul funciona no navegador, no computador e no celular." },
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
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#" className="text-xl font-extrabold text-slate-900">Fluxo <span className="text-blue-600">Azul</span></a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-blue-600">{l.label}</a>)}
          <a href={CTA_URL} className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Testar grátis</a>
        </nav>
        <button onClick={() => setOpen(!open)} className="text-2xl text-slate-700 md:hidden" aria-label="Abrir menu">☰</button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 px-5 py-4 md:hidden">
          {links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 font-medium text-slate-700">{l.label}</a>)}
          <a href={CTA_URL} className="mt-3 block rounded-full bg-blue-600 px-5 py-3 text-center font-semibold text-white">Testar grátis</a>
        </nav>
      )}
    </header>
  );
}

export default function Home() {
  const [faltas, setFaltas] = useState(8);
  const [ticket, setTicket] = useState(180);
  const [faqAberta, setFaqAberta] = useState<number | null>(0);
  const perda = faltas * ticket;
  return (
    <main className="bg-white text-slate-900">
      <Header />

      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">Para clínicas de estética</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Agenda confirmada. <span className="text-blue-600">Parcelas organizadas.</span></h1>
            <p className="mt-5 text-lg text-slate-600">O Fluxo Azul organiza os horários da sua clínica, ajuda a confirmar a presença das pacientes e mantém as parcelas pagas, a vencer e em atraso em um só lugar.</p>
            <p className="mt-3 text-slate-600">Scripts prontos para você revisar e enviar pelo seu WhatsApp — Nada é enviado automaticamente: você revisa e envia pelo seu WhatsApp.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CTA_URL} className="rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">Testar grátis por 14 dias</a>
              <a href="#modulos" className="rounded-full border border-slate-300 px-7 py-3.5 font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700">Ver como funciona</a>
            </div>
            <p className="mt-4 text-sm text-slate-500">Sem cartão no teste · Funciona no celular e no computador</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-blue-100">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Parcelas organizadas</p>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3"><span className="font-medium">Parcela paga</span><span className="font-bold text-emerald-700">em dia</span></div>
              <div className="flex items-center justify-between rounded-2xl bg-amber-50 px-4 py-3"><span className="font-medium">Vence esta semana</span><span className="font-bold text-amber-700">acompanhar</span></div>
              <div className="flex items-center justify-between rounded-2xl bg-rose-50 px-4 py-3"><span className="font-medium">Em atraso</span><span className="font-bold text-rose-700">revisar script</span></div>
            </div>
            <div className="mt-6 rounded-2xl bg-blue-600 p-5 text-white">
              <p className="text-sm text-blue-100">Script pronto para revisar</p>
              <p className="mt-2 font-medium">“Olá! Passando para confirmar seu horário de amanhã. Posso confirmar?”</p>
              <p className="mt-3 text-sm text-blue-100">Você revisa e envia pelo seu WhatsApp. Nada é enviado automaticamente.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">Onde a clínica perde dinheiro sem perceber</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dores.map((d) => (
            <article key={d.title} className="rounded-3xl border border-slate-200 p-6">
              <div className="text-3xl">{d.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-slate-600">{d.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="modulos" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold">Três módulos, uma rotina organizada</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {modulos.map((m) => (
              <article key={m.name} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="text-3xl">{m.icon}</div>
                <h3 className="mt-4 text-xl font-extrabold">{m.name}</h3>
                <p className="font-semibold text-blue-600">{m.tag}</p>
                <p className="mt-3 text-slate-600">{m.text}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {m.items.map((i) => <li key={i}>✓ {i}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {passos.map((p, idx) => (
              <div key={p.title} className="rounded-3xl border border-slate-200 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-bold text-white">{idx + 1}</span>
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">O que muda na sua rotina</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((b) => (
            <article key={b.title} className="rounded-3xl border border-slate-200 p-6">
              <div className="text-3xl">{b.icon}</div>
              <h3 className="mt-4 font-bold">{b.title}</h3>
              <p className="mt-2 text-slate-600">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="calculadora" className="bg-blue-600 py-16 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl font-extrabold">Quanto as faltas podem custar?</h2>
          <p className="mt-3 text-blue-100">Estimativa ilustrativa, sem garantia de resultado: multiplique as faltas do mês pelo valor médio do atendimento.</p>
          <div className="mt-10 grid gap-8 text-left md:grid-cols-2">
            <label className="block">
              <span className="font-semibold">Faltas por mês: {faltas}</span>
              <input type="range" min={0} max={40} value={faltas} onChange={(e) => setFaltas(Number(e.target.value))} className="mt-3 w-full" />
            </label>
            <label className="block">
              <span className="font-semibold">Valor médio do atendimento: R$ {ticket}</span>
              <input type="range" min={50} max={600} step={10} value={ticket} onChange={(e) => setTicket(Number(e.target.value))} className="mt-3 w-full" />
            </label>
          </div>
          <p className="mt-10 text-lg">Horários vagos podem representar até</p>
          <p className="text-5xl font-extrabold">R$ {perda.toLocaleString("pt-BR")}<span className="text-xl font-semibold">/mês</span></p>
          <a href={CTA_URL} className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-blue-700 hover:bg-blue-50">Começar o teste grátis</a>
        </div>
      </section>

      <section id="precos" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold">Planos para a sua clínica</h2>
        <p className="mt-3 text-center text-slate-600">Comece com 14 dias grátis, sem cartão. Depois, escolha: 1 módulo no Pro, o combo completo no Business ou o combo + rede de empresários no Premium. Indique e Ganhe vale no Pro, Business e Premium; só o Diretório é exclusivo do Premium. Cancele quando quiser.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {planos.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-3xl border p-6 ${p.name === "Business" ? "border-emerald-400 shadow-xl shadow-emerald-500/25 lg:-translate-y-3" : p.name === "Premium" ? "border-amber-500/70 shadow-lg shadow-amber-500/20" : "border-slate-200"}`}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-2xl">{p.icon}</div><span className={`mb-3 w-fit rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${p.name === "Premium" ? "bg-amber-500 text-slate-950" : p.name === "Business" ? "bg-emerald-400 text-slate-950" : "bg-blue-600 text-white"}`}>{p.badge}</span><h3 className="text-xl font-extrabold">{p.name}</h3>
              <p className="mt-4 text-3xl font-extrabold">{p.price}<span className="text-base font-semibold text-slate-500">{p.period}</span></p>
              <p className="mt-3 text-sm text-slate-600">{p.desc}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                {p.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
              <a href={CTA_URL} className="mt-6 rounded-full bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700">Testar grátis</a>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center text-3xl font-extrabold">Perguntas frequentes</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, idx) => (
              <div key={f.q} className="rounded-2xl bg-white">
                <button onClick={() => setFaqAberta(faqAberta === idx ? null : idx)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold">
                  {f.q}
                  <ChevronDown className={faqAberta === idx ? "rotate-180 transition" : "transition"} />
                </button>
                {faqAberta === idx && <p className="px-5 pb-5 text-slate-600">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 text-center">
        <h2 className="text-3xl font-extrabold">Organize a agenda e as parcelas da sua clínica</h2>
        <p className="mt-4 text-slate-600">Teste por 14 dias, sem cartão, e veja as parcelas organizadas e os scripts prontos para revisar na sua rotina.</p>
        <a href={CTA_URL} className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700">Testar grátis por 14 dias</a>
      </section>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-slate-500">
          <p><strong className="text-slate-800">Fluxo Azul</strong> — agenda e parcelas organizadas para clínicas de estética.</p>
          <nav className="flex gap-5">
            <a href="/privacidade" className="hover:text-blue-600">Privacidade</a>
            <a href="/termos" className="hover:text-blue-600">Termos</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
