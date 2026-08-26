import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, ChevronDown, CircleDollarSign,
  ClipboardCheck, Clock3, FileCheck2, FileWarning, Gavel, HeartPulse,
  Mail, MessageCircle, Phone, Scale, ShieldCheck, Stethoscope,
} from "lucide-react";
import { createElement } from "react";
import heroPhoto from "../../../assets/1782219943566.webp";
import lawyerPhoto from "../../../assets/Foto 1.webp";
import { contactAnchor, templateConfig as site, whatsappUrl } from "../../../config/template.config";

const situations = [
  { icon: BriefcaseBusiness, title: "Trabalhou sem carteira assinada", text: "Você trabalhou com rotina, horários e responsabilidades, mas não teve o vínculo formalizado.", cta: "Analisar meu caso" },
  { icon: FileWarning, title: "Foi demitido e tem dúvidas sobre a rescisão", text: "Você saiu da empresa e quer entender se as verbas rescisórias foram calculadas corretamente.", cta: "Quero orientação" },
  { icon: Clock3, title: "Horas extras não foram pagas", text: "Sua jornada ultrapassava o horário habitual e você não recebeu corretamente pelas horas trabalhadas.", cta: "Analisar meu caso" },
  { icon: ShieldCheck, title: "Sofreu um acidente de trabalho", text: "Você sofreu um acidente durante o trabalho ou em situação relacionada às atividades profissionais.", cta: "Falar com a equipe" },
  { icon: HeartPulse, title: "Desenvolveu uma doença relacionada ao trabalho", text: "Uma condição de saúde surgiu ou se agravou durante o período de trabalho e você precisa entender a situação jurídica.", cta: "Quero analisar" },
  { icon: Stethoscope, title: "Fez cirurgia e o problema estava relacionado ao trabalho", text: "Você precisou passar por cirurgia, afastamento ou tratamento após uma condição que pode ter relação com suas atividades profissionais.", cta: "Analisar meu caso" },
];

const otherIssues = [
  [BadgeCheck, "Vínculo empregatício", "Trabalhou sem registro e precisa entender sua situação."],
  [Clock3, "Horas extras e jornada", "A jornada realizada não correspondia ao que era registrado ou pago."],
  [CircleDollarSign, "Verbas rescisórias", "Existem dúvidas sobre os valores recebidos na demissão."],
  [BriefcaseBusiness, "Acúmulo ou desvio de função", "Você passou a exercer atividades ou responsabilidades diferentes das inicialmente previstas."],
  [ShieldCheck, "Acidente de trabalho", "Ocorreu acidente durante ou em razão das atividades profissionais."],
  [HeartPulse, "Doença ocupacional", "Existe suspeita de relação entre a doença e o trabalho realizado."],
];

const steps = [
  [MessageCircle, "Você conta o que aconteceu", "Informe sua situação profissional, o problema enfrentado e, se houver, o acidente, doença ou cirurgia."],
  [ClipboardCheck, "O caso é analisado", "São avaliadas as informações e os documentos disponíveis."],
  [Scale, "Você recebe orientação", "Você entende quais questões jurídicas podem ser avaliadas e os próximos passos possíveis."],
];

const faqs = [
  ["Sofri um acidente no trabalho. Posso buscar orientação?", "Sim. A situação pode ser analisada considerando as circunstâncias do acidente, as atividades exercidas e os documentos disponíveis."],
  ["Fiz uma cirurgia e acredito que o problema tenha relação com meu trabalho. Posso procurar orientação?", "Sim. É possível analisar a situação e os elementos que possam indicar relação entre a condição e o trabalho."],
  ["Uma doença pode estar relacionada ao trabalho?", "Dependendo das circunstâncias, uma doença pode ter relação com as atividades ou condições de trabalho. A situação precisa ser analisada individualmente."],
  ["Fui demitido depois de um problema de saúde. O que devo fazer?", "A situação pode ser analisada considerando o histórico do contrato, a condição apresentada e as circunstâncias da demissão."],
  ["Não tenho todos os documentos. Posso entrar em contato?", "Sim. Os documentos disponíveis podem ajudar na análise inicial, e a equipe poderá orientar sobre quais informações são relevantes."],
];

function handleContact(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Olá! Meu nome é ${data.get("name")}. Gostaria de analisar uma situação trabalhista.\n\nRelato inicial:\n${data.get("case")}`;
  window.location.href = whatsappUrl(message);
}

function ContactButton({ children, className = "button gold-button" }) {
  return <a className={className} href={contactAnchor}>{children}<ArrowRight /></a>;
}

export function HomePage() {
  return <>
    <section className="hero" id="inicio">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="eyebrow light"><Scale /> Direito trabalhista</span>
        <h1>Seus direitos trabalhistas foram <em>respeitados?</em></h1>
        <p className="hero-lead"><strong>Problemas com registro, demissão, horas extras, acidente de trabalho ou doença ocupacional</strong> podem exigir uma análise jurídica da sua situação.</p>
        <p>Se você se afastou, passou por cirurgia ou ficou com limitações após um problema relacionado ao trabalho, também é importante entender quais questões podem ser avaliadas.</p>
        <ContactButton>Quero analisar meu caso</ContactButton>
        <div className="hero-contact"><a href={`tel:+${site.contact.phone}`}><Phone />{site.contact.phoneLabel}</a><a href={`mailto:${site.contact.email}`}><Mail />{site.contact.email}</a></div>
      </div>
      <img className="hero-person" src={heroPhoto} alt="Advogado do escritório Nogueira de Sá sentado em seu ambiente profissional" />
    </section>

    <section className="situations" id="situacoes"><div className="container">
      <header className="section-heading centered"><span className="eyebrow">Identifique sua situação</span><h2>Você passou por alguma destas situações?</h2><p>Cada relação de trabalho tem circunstâncias próprias. Veja alguns exemplos que podem ser avaliados.</p></header>
      <div className="situation-grid">{situations.map(({ icon, title, text, cta }) => <article key={title}><span className="round-icon">{createElement(icon)}</span><h3>{title}</h3><p>{text}</p><a className="card-link" href={contactAnchor}>{cta}<ArrowRight /></a></article>)}</div>
    </div></section>

    <section className="health-work" id="saude-trabalho"><div className="container health-grid">
      <div className="health-photo" role="img" aria-label="Sala de reunião do escritório Nogueira de Sá" />
      <div><span className="eyebrow light">Acidente, doença ou cirurgia relacionada ao trabalho?</span><h2>Seu problema não terminou quando você saiu do hospital.</h2><p>Após um acidente, doença ocupacional ou cirurgia, podem surgir dúvidas sobre <strong>afastamento, relação com o trabalho, documentação, estabilidade e demais direitos trabalhistas</strong>.</p><p>A situação precisa ser analisada individualmente, considerando o que aconteceu, as atividades exercidas e os documentos disponíveis.</p><ContactButton>Quero analisar meu caso</ContactButton></div>
    </div></section>

    <section className="other-issues"><div className="container">
      <header className="section-heading"><div><span className="eyebrow">Outras situações trabalhistas</span><h2>Entenda o que pode ser avaliado.</h2></div><ContactButton className="button outline-button">Quero analisar meu caso</ContactButton></header>
      <div className="issue-list">{otherIssues.map(([icon, title, text]) => <article key={title}>{createElement(icon)}<div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </div></section>

    <section className="process" id="como-funciona"><div className="container"><header className="section-heading centered"><span className="eyebrow">Como funciona</span><h2>Clareza em cada etapa do atendimento.</h2></header><div className="process-grid">{steps.map(([icon, title, text], index) => <article key={title}><b>0{index + 1}</b>{createElement(icon)}<h3>{title}</h3><p>{text}</p></article>)}</div><div className="center-action"><ContactButton>Solicitar atendimento</ContactButton></div></div></section>

    <section className="lawyer" id="atendimento"><div className="container lawyer-grid"><img className="lawyer-photo" src={lawyerPhoto} alt="Advogado da Nogueira de Sá Advogados" /><div><span className="eyebrow">Sobre o atendimento</span><h2>Orientação jurídica para diferentes situações trabalhistas</h2><p>O atendimento é individualizado e considera as particularidades de cada relação de trabalho.</p><p>A análise pode envolver <strong>vínculo empregatício, jornada, horas extras, rescisão, acidente de trabalho, doença ocupacional e situações relacionadas a afastamentos ou cirurgias</strong>.</p><div className="lawyer-values"><span><Gavel /> Análise individual</span><span><FileCheck2 /> Orientação responsável</span></div><ContactButton className="button ink-button">Falar com a equipe</ContactButton></div></div></section>

    <section className="faq" id="faq"><div className="container faq-grid"><header><span className="eyebrow">Perguntas frequentes</span><h2>Informação para você dar o próximo passo com segurança.</h2><p>As respostas são gerais e não substituem uma análise jurídica individual.</p></header><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown /></summary><p>{answer}</p></details>)}</div></div></section>

    <section className="contact" id="contato"><div className="container contact-grid"><div><span className="eyebrow light">Aconteceu algo no trabalho?</span><h2>Conte o que aconteceu e entenda quais questões podem ser analisadas.</h2><p>Se houve acidente, doença, cirurgia, demissão ou outra irregularidade, envie um relato inicial. O botão abrirá o WhatsApp com a mensagem preenchida para você revisar e enviar.</p><div className="direct-contact"><a href={whatsappUrl()}><MessageCircle /> <span><small>WhatsApp</small>{site.contact.phoneLabel}</span></a><a href={`tel:+${site.contact.phone}`}><Phone /> <span><small>Telefone</small>{site.contact.phoneLabel}</span></a></div></div><form className="contact-form" onSubmit={handleContact}><label>Seu nome<input name="name" required minLength="2" maxLength="80" autoComplete="name" placeholder="Ex.: Maria Silva" /></label><label>Conte brevemente o que aconteceu<textarea name="case" required minLength="10" maxLength="1000" rows="5" placeholder="Ex.: Fui demitido após um afastamento e tenho dúvidas sobre a rescisão." /></label><button className="button whatsapp-button" type="submit">Continuar no WhatsApp <MessageCircle /></button><small>Você poderá revisar a mensagem antes de enviá-la no WhatsApp. Não inclua CPF, dados bancários ou documentos sensíveis neste relato inicial.</small></form></div></section>

    <a className="floating-contact" href={whatsappUrl()} aria-label="Falar com Nogueira de Sá Advogados pelo WhatsApp"><MessageCircle /></a>
  </>;
}
