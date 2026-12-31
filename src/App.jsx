import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import DotGrid from './components/DotGrid.jsx';
// Componentes React Bits (registro @react-bits, https://reactbits.dev/r/{name}.json)
import StaggeredMenu from './components/reactbits/StaggeredMenu.jsx';
import DecryptedText from './components/reactbits/DecryptedText.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import ClickSpark from './components/reactbits/ClickSpark.jsx';
import AnimatedContent from './components/reactbits/AnimatedContent.jsx';
import Logo, { Symbol } from './components/Logo.jsx';
import { IconAutomation, IconIntelligence, IconGeo, IconWeb, Arrow } from './components/Icons.jsx';
import { NAV, SERVICES, FLOW_NODES, FLOW_PATHS, GEO_PILLARS, STEPS, TICKER, GEO_CHAT } from './content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Identidade de movimento (motion-design skill → personalidade "Corporate/Energetic", material metal):
// curva-assinatura expo.out, três durações (0.3 / 0.7 / 1.1s), entrada = subir 24px + revelar.
const EASE = 'expo.out';
const ICONS = { automation: IconAutomation, intelligence: IconIntelligence, geo: IconGeo, web: IconWeb };

const DOT_PROPS = {
  baseColor: '#34343A',
  activeColor: '#FFC629',
  dotSize: 3,
  gap: 22,
  proximity: 150,
  shockRadius: 300,
  shockStrength: 4,
  glow: 0.6,
  swell: 0.9
};

const ACCENT = '#FFC629';
const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#';

// Texto que "decodifica" no hover (menus) ou ao entrar na tela (rótulos de seção)
function Scramble({ text, on = 'hover' }) {
  return (
    <DecryptedText
      text={text}
      animateOn={on}
      sequential
      speed={on === 'view' ? 32 : 28}
      maxIterations={8}
      characters={SCRAMBLE}
      scrambleColor={ACCENT}
    />
  );
}

const MENU_ITEMS = NAV.map(([label, link]) => ({ label, link, ariaLabel: `Ir para ${label}` }));

export default function App() {
  const root = useRef(null);
  const [sent, setSent] = useState(false);
  const [active, setActive] = useState('');

  // Seção atual → indicador do menu desktop
  useEffect(() => {
    const sections = NAV.map(([, href]) => document.querySelector(href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
        const { reduce } = ctx.conditions;
        if (reduce) return;

        // HERO — primária (título), secundária (apoio/CTAs), ambiente (DotGrid já faz o intro)
        const split = SplitText.create('.hero__title', { type: 'words' });
        const tl = gsap.timeline({ defaults: { ease: EASE } });
        tl.from('.nav, .nav-mobile .sm-toggle', { y: -24, autoAlpha: 0, duration: 0.7 })
          .from(split.words, { yPercent: 60, autoAlpha: 0, rotateX: -50, transformOrigin: '50% 100%', duration: 1.1, stagger: 0.07 }, 0.15)
          .from('.hero__eyebrow, .hero__lead, .hero__ctas > *', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.55)
          .from('.hero__spec li', { x: 16, autoAlpha: 0, duration: 0.5, stagger: 0.06 }, 0.8);

        // Ticker contínuo (camada ambiente)
        gsap.to('.ticker__track', { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });

        // Posicionamento — palavras acendem com o scroll
        const words = SplitText.create('.manifesto__text', { type: 'words' });
        gsap.fromTo(
          words.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 60%', scrub: 0.6 }
          }
        );

        // Entradas em lote: títulos de seção e cards
        gsap.set('.reveal', { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch('.reveal', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.7, ease: EASE, stagger: 0.08, overwrite: true })
        });

        // Fluxo de automação — conexões se desenham, nós acendem em sequência
        gsap.set('.flow__pulse', { autoAlpha: 0 });
        gsap
          .timeline({ scrollTrigger: { trigger: '.flow__board', start: 'top 75%', once: true } })
          .from('.flow__node', { autoAlpha: 0, y: 16, duration: 0.6, ease: EASE, stagger: 0.14 }, 0.2)
          .fromTo('.flow__wire', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.12 }, 0.4)
          .to('.flow__pulse', { autoAlpha: 1, duration: 0.3 }, '>-0.2');

        // GEO — resposta "digitada" quando o painel entra
        const answer = root.current.querySelector('.geo-answer__text');
        const full = answer.textContent;
        const typer = { n: 0 };
        gsap
          .timeline({ scrollTrigger: { trigger: '.geo-chat', start: 'top 75%', once: true } })
          .from('.geo-chat__q', { autoAlpha: 0, y: 12, duration: 0.5, ease: EASE }, 0.5)
          .set(answer, { textContent: '' })
          .to(
            typer,
            {
              n: full.length,
              duration: full.length / 60,
              ease: 'none',
              onUpdate: () => {
                answer.textContent = full.slice(0, Math.round(typer.n));
              }
            },
            '+=0.3'
          )
          .from('.geo-chat__sources', { autoAlpha: 0, y: 8, duration: 0.5, ease: EASE });

        // Processo — linha de progresso acompanha o scroll
        gsap.fromTo(
          '.steps__progress',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } }
        );

        return () => {
          split.revert();
          words.revert();
          answer.textContent = full;
        };
      });
    },
    { scope: root }
  );

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={root}>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="nav">
        <a href="#topo" className="nav__brand" aria-label="ATLON, início">
          <Logo />
        </a>
        <nav className="nav__links" aria-label="Principal">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'is-active' : undefined} aria-current={active === href ? 'true' : undefined}>
              <Scramble text={label} />
            </a>
          ))}
        </nav>
        <span className="nav__cta">
          <Magnet padding={60} magnetStrength={4}>
            <a href="#contato" className="btn btn--accent btn--sm">
              Transforme seu negócio
            </a>
          </Magnet>
        </span>
      </header>

      {/* Menu mobile — StaggeredMenu (React Bits), só abaixo de 960px */}
      <StaggeredMenu
        className="nav-mobile"
        isFixed
        position="right"
        items={MENU_ITEMS}
        displaySocials={false}
        displayItemNumbering
        colors={['#1F1F23', '#FFC629']}
        accentColor={ACCENT}
        menuButtonColor="#F7F5EF"
        openMenuButtonColor="#F7F5EF"
        changeMenuColorOnOpen={false}
        onMenuOpen={() => document.documentElement.classList.add('menu-open')}
        onMenuClose={() => document.documentElement.classList.remove('menu-open')}
        footer={
          <a href="#contato" className="btn btn--accent">
            Transforme seu negócio <Arrow />
          </a>
        }
      />

      <main id="conteudo">
        {/* HERO */}
        <section className="hero" id="topo">
          <div className="hero__bg">
            <DotGrid {...DOT_PROPS} fade={0.5} />
          </div>
          <div className="hero__inner">
            <div className="hero__copy">
              <p className="hero__eyebrow mono">
                <span className="tick" /> Automação · IA · GEO · Sites
              </p>
              <h1 className="hero__title">Tecnologia que move negócios.</h1>
              <p className="hero__lead">
                Construímos soluções tecnológicas para empresas que querem operar melhor, crescer mais e ir além.
              </p>
              <div className="hero__ctas">
                <Magnet padding={70} magnetStrength={4}>
                  <a href="#contato" className="btn btn--accent">
                    Transforme seu negócio <Arrow />
                  </a>
                </Magnet>
                <a href="#servicos" className="btn btn--ghost">
                  Conheça os serviços
                </a>
              </div>
            </div>
            <div className="hero__visual">
              <ul className="hero__spec mono" aria-label="Frentes da ATLON">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <span>{s.division}</span>
                    <b>{s.short}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i}>
                {t}
                <i />
              </span>
            ))}
          </div>
        </div>

        {/* POSICIONAMENTO */}
        <section className="band manifesto" id="posicionamento">
          <div className="wrap manifesto__grid">
            <p className="label mono"><Scramble text="Posicionamento" on="view" /></p>
            <p className="manifesto__text">
              A ATLON assume a complexidade tecnológica da sua empresa e impulsiona a operação. Somos parceira de transformação
              tecnológica, não apenas uma agência de marketing: automação, inteligência artificial, GEO e sites sob uma única marca.
            </p>
          </div>
        </section>

        {/* SERVIÇOS */}
        <section className="band services" id="servicos">
          <div className="wrap">
            <header className="section-head reveal">
              <p className="label mono"><Scramble text="Serviços" on="view" /></p>
              <h2>Uma marca, quatro frentes de tecnologia.</h2>
            </header>
            <div className="services__grid">
              {SERVICES.map((s) => {
                const Icon = ICONS[s.id];
                return (
                  <SpotlightCard
                    key={s.id}
                    role="article"
                    className="card reveal"
                    spotlightColor={ACCENT}
                    intensity={0.12}
                    spotlightSize={280}
                    borderGlow={0.5}
                    style={{ '--spotlight-card-surface': 'var(--surface)', '--spotlight-card-border': 'transparent', '--spotlight-card-shadow': 'none' }}
                  >
                    <div className="card__top">
                      <span className="card__icon">
                        <Icon />
                      </span>
                      <span className="mono card__division">{s.division}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul>
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* FLUXO DE AUTOMAÇÃO */}
        <section className="band flow" id="automacao">
          <div className="wrap">
            <header className="section-head section-head--split reveal">
              <div>
                <p className="label mono"><Scramble text="Automação + IA" on="view" /></p>
                <h2>Automação que conecta cada etapa da operação.</h2>
              </div>
              <p className="section-head__aside">
                Integramos sistemas, dados e modelos de IA em fluxos que rodam sozinhos, com rastreabilidade e controle do seu time.
              </p>
            </header>
            <div className="flow__board">
              <svg className="flow__wires" viewBox="0 0 1000 420" aria-hidden="true">
                {FLOW_PATHS.map((d, i) => (
                  <g key={i}>
                    <path d={d} className="flow__wire-bg" />
                    <path id={`wire-${i}`} d={d} className="flow__wire" pathLength="1" />
                    <circle r="5" className="flow__pulse">
                      <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" begin={`${i * 0.35}s`}>
                        <mpath href={`#wire-${i}`} />
                      </animateMotion>
                    </circle>
                  </g>
                ))}
              </svg>
              <ol className="flow__nodes">
                {FLOW_NODES.map((n) => (
                  <li key={n.id} className={`flow__node ${n.ai ? 'is-ai' : ''}`} style={{ '--x': n.x, '--y': n.y }}>
                    <span className="mono">{n.kind}</span>
                    <strong>{n.title}</strong>
                  </li>
                ))}
              </ol>
              <p className="flow__note mono">Exemplo ilustrativo de fluxo</p>
            </div>
          </div>
        </section>

        {/* GEO */}
        <section className="band geo" id="geo">
          <div className="wrap geo__grid">
            <div className="geo__copy">
              <header className="section-head reveal">
                <p className="label mono"><Scramble text="GEO · Generative Engine Optimization" on="view" /></p>
                <h2>Seja a resposta quando seu cliente pergunta à IA.</h2>
              </header>
              <p className="reveal geo__lead">
                Cada vez mais decisões começam em assistentes de IA. GEO é o trabalho de tornar sua empresa encontrável, compreensível e
                citável por esses motores generativos.
              </p>
              <ul className="geo__pillars">
                {GEO_PILLARS.map((p) => (
                  <li key={p.title} className="reveal">
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="geo-chat" aria-label="Simulação de resposta de um assistente de IA">
              <div className="geo-chat__bar mono">
                <i />
                <i />
                <i />
                <span>assistente de IA</span>
              </div>
              <p className="geo-chat__q">{GEO_CHAT.question}</p>
              <div className="geo-answer">
                <span className="geo-answer__mark" aria-hidden="true" />
                <p className="geo-answer__text">{GEO_CHAT.answer}</p>
              </div>
              <div className="geo-chat__sources mono">
                <span>Fontes</span>
                {GEO_CHAT.sources.map((s, i) => (
                  <span key={s} className={i === 0 ? 'is-hit' : ''}>
                    {s}
                  </span>
                ))}
              </div>
              <figcaption className="mono">Simulação ilustrativa. Não representa um resultado real.</figcaption>
            </figure>
          </div>
        </section>

        {/* PROCESSO */}
        <section className="band process" id="processo">
          <div className="wrap">
            <header className="section-head reveal">
              <p className="label mono"><Scramble text="Como trabalhamos" on="view" /></p>
              <h2>Do diagnóstico à evolução contínua.</h2>
            </header>
            <div className="steps">
              <span className="steps__rail" aria-hidden="true">
                <span className="steps__progress" />
              </span>
              <ol>
                {STEPS.map((s) => (
                  <li key={s.title} className="reveal">
                    <span className="steps__dot" aria-hidden="true" />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CTA + CONTATO */}
        <section className="cta" id="contato">
          <div className="cta__bg">
            <DotGrid {...DOT_PROPS} gap={26} fade={0.6} intro={false} />
          </div>
          <div className="wrap cta__grid">
            <div className="reveal">
              <p className="label mono"><Scramble text="Contato" on="view" /></p>
              <h2 className="cta__title">Transforme seu negócio.</h2>
              <p className="cta__lead">Conte o que sua operação precisa. Respondemos com um diagnóstico inicial e os próximos passos.</p>
            </div>
            <form className="form reveal" onSubmit={onSubmit}>
              {sent ? (
                <AnimatedContent className="form__done" role="status" distance={16} duration={0.7} ease="expo.out" trigger="mount">
                  <Symbol size={18} />
                  <p>
                    <strong>Mensagem registrada nesta pré-visualização.</strong>
                    <br />O envio será conectado ao e-mail ou CRM da ATLON na versão de produção.
                  </p>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => setSent(false)}>
                    Enviar outra
                  </button>
                </AnimatedContent>
              ) : (
                <>
                  <div className="form__row">
                    <label>
                      Nome
                      <input name="nome" autoComplete="name" required />
                    </label>
                    <label>
                      Empresa
                      <input name="empresa" autoComplete="organization" />
                    </label>
                  </div>
                  <div className="form__row">
                    <label>
                      E-mail
                      <input name="email" type="email" autoComplete="email" required />
                    </label>
                    <label>
                      WhatsApp
                      <input name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" />
                    </label>
                  </div>
                  <label>
                    Interesse
                    <select name="interesse" defaultValue="">
                      <option value="" disabled>
                        Selecione
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id}>{s.division}</option>
                      ))}
                      <option>Ainda não sei</option>
                    </select>
                  </label>
                  <label>
                    O que você quer resolver?
                    <textarea name="mensagem" rows="3" />
                  </label>
                  <ClickSpark className="form__spark" sparkColor={ACCENT} sparkCount={10} sparkRadius={26} sparkSize={10} duration={450}>
                    <button className="btn btn--accent" type="submit">
                      Enviar <Arrow />
                    </button>
                  </ClickSpark>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <AnimatedContent className="wrap footer__grid" distance={32} duration={0.9} ease="expo.out" stagger={0.08} threshold={0.05}>
          <div>
            <Logo size={24} />
            <p className="footer__tag">Tecnologia que move negócios.</p>
          </div>
          <nav aria-label="Rodapé" className="footer__links">
            {NAV.map(([label, href]) => (
              <a key={href} href={href}>
                <Scramble text={label} />
              </a>
            ))}
          </nav>
          <p className="mono footer__meta">© {new Date().getFullYear()} ATLON · Automação · IA · GEO · Web</p>
        </AnimatedContent>
      </footer>
    </div>
  );
}
