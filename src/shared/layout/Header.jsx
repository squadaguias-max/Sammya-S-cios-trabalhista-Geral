import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/logo 1.webp";
import { contactAnchor } from "../../config/template.config";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href="#inicio" aria-label="Nogueira de Sá Advogados — página inicial"><img src={logo} alt="Nogueira de Sá Advogados" /></a>
    <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button>
    <nav id="main-navigation" className={open ? "nav open" : "nav"} aria-label="Navegação principal"><a href="#situacoes" onClick={close}>Situações</a><a href="#saude-trabalho" onClick={close}>Acidente e doença</a><a href="#como-funciona" onClick={close}>Como funciona</a><a href="#atendimento" onClick={close}>Atendimento</a><a href="#faq" onClick={close}>Dúvidas</a><a className="header-cta" href={contactAnchor} onClick={close}>Analisar meu caso <MessageCircle /></a></nav>
  </div></header>;
}
