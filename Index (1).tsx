import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/nyck-hero.png";
import teamImg from "@/assets/nyck-team.jpeg";
import cut1 from "@/assets/cut-1.jpeg";
import cut2 from "@/assets/cut-2.jpeg";
import cut3 from "@/assets/cut-3.jpeg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Scissors, Flame, TrendingUp, Users, Shield, Star, Zap } from "lucide-react";

const Hero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <section ref={ref} className="relative h-[110vh] w-full overflow-hidden bg-background grain">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img src={heroImg} alt="Nyck na neve" className="h-full w-full object-cover object-center" />
        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
        <div className="absolute inset-0 bg-radial-ember opacity-40" />
      </motion.div>

      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2">
          <Scissors className="h-5 w-5 text-primary" />
          <span className="font-condensed text-xl tracking-widest">NYCK</span>
        </div>
        <span className="hidden font-condensed text-sm tracking-[0.3em] text-muted-foreground md:block">
          MÉTODO • 2026
        </span>
      </div>

      <motion.div
        style={{ y: titleY, opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center -mt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-primary" />
          <span className="font-condensed text-xs tracking-[0.5em] text-primary">A REAL SOBRE GRANA</span>
          <span className="h-px w-12 bg-primary" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl leading-[0.95] sm:text-6xl md:text-8xl lg:text-[8.5rem] max-w-6xl"
        >
          VOCÊ <span className="text-stroke">NÃO</span> PRECISA
          <br />
          DE <span className="text-gradient-ember">FACULDADE</span>
          <br />
          PRA GANHAR DINHEIRO.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 font-condensed text-xl md:text-3xl tracking-wide text-foreground/90 max-w-3xl"
        >
          Precisa de uma <span className="text-primary">habilidade</span> que paga.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-12"
        >
          <Button size="lg" variant="ember" className="pulse-ember">
            QUERO MUDAR DE VIDA
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-fade-bottom z-10 pointer-events-none" />
    </section>
  );
};

const StorySection = () => {
  const phrases = [
    { text: "SEM DINHEIRO.", style: "muted" },
    { text: "SEM CLIENTE.", style: "muted" },
    { text: "SEM DIREÇÃO.", style: "muted" },
    { text: "ATÉ ENCONTRAR ALGO", style: "fade" },
    { text: "QUE MUDA TUDO.", style: "accent" },
    { text: "UMA MÁQUINA.", style: "white" },
    { text: "UM CORTE.", style: "white" },
    { text: "UMA NOVA VIDA.", style: "ember" },
  ];

  return (
    <section className="relative bg-background py-40 overflow-hidden">
      {/* Subtle ember glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-radial-ember opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6">
        {phrases.map((p, i) => {
          const ref = useRef<HTMLDivElement>(null);
          const inView = useInView(ref, { once: true, margin: "-25%" });
          const isPause = i === 3;
          return (
            <motion.div
              key={i}
              ref={ref}
              initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`${isPause ? "py-8 mt-12" : "py-10"} font-display ${
                p.style === "ember" ? "text-6xl sm:text-8xl md:text-9xl" : "text-5xl sm:text-7xl md:text-8xl"
              } ${i % 2 === 0 ? "text-left" : "text-right"} ${
                p.style === "ember"
                  ? "text-gradient-ember"
                  : p.style === "accent"
                    ? "text-accent"
                    : p.style === "muted"
                      ? "text-stroke"
                      : p.style === "fade"
                        ? "text-muted-foreground"
                        : "text-foreground"
              }`}
            >
              {p.text}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

const Transformations = () => {
  const items = [
    { img: cut1, label: "DESIGN COM NAVALHA", tag: "PLATINADO" },
    { img: cut2, label: "TAPER FADE TEXTURIZADO", tag: "PLATINADO" },
    { img: cut3, label: "PLATINADO MILITAR", tag: "PLATINADO" },
  ];

  return (
    <section className="relative bg-secondary py-32 grain overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="font-condensed text-xs tracking-[0.4em] text-primary">TRANSFORMAÇÕES</span>
            <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
              CADA CORTE É UMA<br />
              <span className="text-gradient-ember">TRANSFORMAÇÃO.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Não é só o cabelo que muda. É a postura, a confiança, o jeito de andar pela rua.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[3/4] overflow-hidden bg-background"
            >
              <img
                src={item.img}
                alt={item.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute inset-0 bg-primary/0 transition group-hover:bg-primary/10" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="font-condensed text-xs tracking-[0.3em] text-primary">{item.tag}</span>
                <h3 className="mt-1 font-display text-2xl md:text-3xl">{item.label}</h3>
              </div>
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/90 backdrop-blur opacity-0 transition group-hover:opacity-100">
                <ArrowRight className="h-4 w-4 text-primary-foreground" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Marquee = () => (
  <div className="relative overflow-hidden border-y border-border bg-background py-8">
    <div className="marquee flex whitespace-nowrap">
      {[...Array(2)].map((_, j) => (
        <div key={j} className="flex shrink-0 items-center gap-12 pr-12">
          {["IDENTIDADE", "TRANSFORMAÇÃO", "MUDANÇA DE VIDA", "MÉTODO NYCK", "BARBEARIA", "POSICIONAMENTO"].map(
            (w, i) => (
              <span key={i} className="flex items-center gap-12 font-display text-5xl md:text-7xl">
                {w}
                <Flame className="h-8 w-8 text-primary" />
              </span>
            )
          )}
        </div>
      ))}
    </div>
  </div>
);

const SocialProof = () => {
  const testimonials = [
    {
      name: "RAFAEL M.",
      role: "Aluno • 4 meses",
      text: "Comecei sem saber segurar uma máquina. Hoje atendo 8 clientes por dia na minha cidade.",
      result: "São Paulo",
    },
    {
      name: "JOÃO P.",
      role: "Aluno • 7 meses",
      text: "O método do Nyck mudou minha cabeça. Não é só técnica, é mentalidade.",
      result: "Belo Horizonte",
    },
    {
      name: "LUCAS S.",
      role: "Aluno • 2 meses",
      text: "Em 60 dias paguei o curso 5x. As redes sociais explodiram seguindo o que ele ensina.",
      result: "Curitiba",
    },
  ];

  return (
    <section className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-2xl"
        >
          <span className="font-condensed text-xs tracking-[0.4em] text-primary">PROVA SOCIAL</span>
          <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
            PESSOAS COMUNS.<br />
            <span className="text-gradient-ember">RESULTADOS REAIS.</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative border border-border bg-card p-8 transition hover:border-primary hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg leading-relaxed text-foreground/90">"{t.text}"</p>
              <div className="mt-8 flex items-end justify-between border-t border-border pt-4">
                <div>
                  <div className="font-condensed text-lg tracking-wider">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
                <div className="font-condensed text-sm tracking-[0.2em] text-accent">{t.result}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-12 overflow-hidden border border-border"
        >
          <img src={teamImg} alt="Alunos do Nyck" className="w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="font-condensed text-xs tracking-[0.4em] text-primary">TURMA PRESENCIAL — 2026</div>
            <div className="font-display text-3xl md:text-5xl mt-2">+ DE 200 ALUNOS FORMADOS.</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* NEW: Impact section between social proof and history */
const ImpactQuote = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={ref} className="relative bg-background py-40 overflow-hidden border-y border-border">
      <motion.div
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="font-display text-[20rem] md:text-[30rem] text-stroke opacity-[0.04] leading-none">
          NYCK
        </div>
      </motion.div>

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Zap className="mx-auto h-10 w-10 text-primary mb-8" />
          <h2 className="font-display text-4xl sm:text-6xl md:text-8xl leading-[0.95]">
            ENQUANTO VOCÊ <span className="text-stroke">PENSA</span>...
          </h2>
          <div className="my-10 mx-auto h-px w-24 bg-gradient-ember" />
          <h3 className="font-display text-4xl sm:text-6xl md:text-8xl leading-[0.95]">
            TEM GENTE <span className="text-gradient-ember">LUCRANDO</span>
            <br />
            COM MÁQUINA NA MÃO.
          </h3>
        </motion.div>
      </div>
    </section>
  );
};

const Story = () => (
  <section className="relative bg-secondary py-32 grain overflow-hidden">
    <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative aspect-[3/4] overflow-hidden"
      >
        <img src={heroImg} alt="Nyck" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent mix-blend-overlay" />
        <div className="absolute bottom-6 left-6 font-condensed text-xs tracking-[0.4em] text-foreground">
          NYCK • DESDE 2023
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="font-condensed text-xs tracking-[0.4em] text-primary">A HISTÓRIA</span>
        <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
          DE <span className="text-stroke">ZERO</span><br />
          A REFERÊNCIA.
        </h2>
        <div className="mt-8 space-y-6 text-lg text-foreground/80 leading-relaxed">
          <p>
            <span className="font-display text-2xl text-gradient-ember">2023.</span> Sem dinheiro.
            Sem oportunidade. Sem ninguém apostando. Nyck pegou uma máquina emprestada e começou a
            cortar cabelo de amigos no quintal de casa.
          </p>
          <p>
            Apanhou bastante. Errou degradê. Estragou cabelo. Perdeu cliente. Mas <span className="text-foreground font-semibold">não parou</span>.
            Estudava madrugada, postava resultado todo dia — mesmo quando ninguém assistia.
          </p>
          <p>
            Em <span className="font-display text-2xl">3 anos</span>, virou referência. Hoje treina os
            barbeiros da nova geração com um método que vai além da tesoura: identidade, postura e dinheiro.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
          {[
            { n: "200+", l: "ALUNOS" },
            { n: "3 ANOS", l: "DE BARBEARIA" },
            { n: "1 MÉTODO", l: "ÚNICO" },
          ].map((s, i) => (
            <div key={i}>
              <div className="font-display text-3xl md:text-4xl text-gradient-ember">{s.n}</div>
              <div className="font-condensed text-xs tracking-[0.2em] text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const Learn = () => {
  const modules = [
    { icon: Scissors, n: "01", title: "TÉCNICAS DE CORTE", desc: "Degradês, navalha, tesoura, design. Do básico ao avançado em sequência prática." },
    { icon: Users, n: "02", title: "COMO ATRAIR CLIENTES", desc: "Roteiro de conteúdo, marketing local, indicação ativa e fidelização real." },
    { icon: TrendingUp, n: "03", title: "GANHAR DINHEIRO", desc: "Precificação, agenda, upsell de serviços e estrutura financeira de barbearia." },
    { icon: Flame, n: "04", title: "POSICIONAMENTO E ESTILO", desc: "Construção de marca pessoal — o que faz cliente escolher VOCÊ entre 100 barbeiros." },
  ];

  return (
    <section className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 max-w-3xl"
        >
          <span className="font-condensed text-xs tracking-[0.4em] text-primary">O CONTEÚDO</span>
          <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
            O QUE VOCÊ<br />
            VAI <span className="text-gradient-ember">DOMINAR.</span>
          </h2>
        </motion.div>

        <div className="grid gap-px bg-border md:grid-cols-2">
          {modules.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-background p-8 md:p-12 transition hover:bg-card"
            >
              <div className="flex items-start justify-between mb-8">
                <m.icon className="h-10 w-10 text-primary transition group-hover:scale-110" />
                <span className="font-display text-5xl text-stroke">{m.n}</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl mb-3">{m.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Objections = () => {
  const items = [
    { obj: "Nunca cortei cabelo na vida.", ans: "O método começa do absoluto zero. Primeira aula: como segurar a máquina." },
    { obj: "Não tenho dinheiro pra investir.", ans: "Parcelado em até 12x. Aluno médio recupera o valor no primeiro mês de cortes." },
    { obj: "Não sei por onde começar.", ans: "Roteiro passo a passo, com checklist semanal. Você só executa." },
  ];

  return (
    <section className="relative bg-secondary py-32 grain overflow-hidden">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="font-condensed text-xs tracking-[0.4em] text-primary">SUAS DÚVIDAS</span>
          <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
            A VERDADE SOBRE<br />
            SUAS <span className="text-stroke">DESCULPAS.</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group border border-border bg-background p-6 md:p-8 transition hover:border-primary"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
                <div className="font-display text-2xl md:text-3xl text-stroke flex-1">"{it.obj}"</div>
                <ArrowRight className="hidden h-6 w-6 text-primary md:block" />
                <div className="flex-1 text-foreground/90 leading-relaxed">{it.ans}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Offer = () => {
  const includes = [
    "Curso online completo com +60 aulas em vídeo HD",
    "Acesso vitalício — estuda no seu ritmo",
    "Módulo de degradês passo a passo",
    "Bônus: Marketing para Barbeiro Iniciante",
    "Bônus: Pack de roteiros para Instagram",
    "Bônus: Comunidade fechada de alunos",
    "Suporte direto com a equipe Nyck",
    "Certificado de conclusão",
  ];

  return (
    <section className="relative bg-background py-32 overflow-hidden">
      <div className="absolute inset-0 bg-radial-ember opacity-60" />
      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="font-condensed text-xs tracking-[0.3em] text-primary">A OFERTA</span>
          <h2 className="mt-2 font-display text-5xl md:text-7xl leading-[0.9]">
            MÉTODO <span className="text-gradient-ember">NYCK.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative border-2 border-primary bg-card shadow-ember"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border">
              <div className="font-condensed text-xs tracking-[0.3em] text-accent mb-4">VOCÊ RECEBE</div>
              <ul className="space-y-3">
                {includes.map((it, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                    <span className="text-foreground/90">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12 bg-secondary">
              <div className="font-condensed text-sm tracking-[0.2em] text-muted-foreground line-through">
                DE R$ 1.997
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-2xl">12x</span>
                <span className="font-display text-7xl md:text-8xl text-gradient-ember leading-none">R$ 49</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">ou R$ 497 à vista</div>

              <Button size="lg" variant="ember" className="mt-8 w-full pulse-ember">
                QUERO ENTRAR AGORA
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <div className="mt-6 flex items-center gap-3 rounded-sm border border-border bg-background/50 p-4">
                <Shield className="h-8 w-8 shrink-0 text-accent" />
                <div>
                  <div className="font-condensed text-sm tracking-wider">GARANTIA DE 7 DIAS</div>
                  <div className="text-xs text-muted-foreground">Não gostou? Devolvemos 100%, sem pergunta.</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FinalCta = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-background grain">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-5xl sm:text-7xl md:text-9xl leading-[0.9] max-w-5xl"
        >
          VOCÊ PODE<br />
          <span className="text-stroke">CONTINUAR</span><br />
          COMO ESTÁ...
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="my-8 h-px w-32 bg-gradient-ember"
        />

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-display text-4xl sm:text-6xl md:text-8xl text-gradient-ember"
        >
          OU COMEÇAR HOJE.
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12"
        >
          <Button size="lg" variant="ember" className="pulse-ember">
            COMEÇAR AGORA
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>

      <footer className="absolute bottom-0 left-0 right-0 z-10 flex flex-col items-center gap-2 border-t border-border bg-background/80 backdrop-blur p-6 text-center md:flex-row md:justify-between md:px-12">
        <div className="flex items-center gap-2">
          <Scissors className="h-4 w-4 text-primary" />
          <span className="font-condensed text-sm tracking-widest">NYCK © 2026</span>
        </div>
        <span className="font-condensed text-xs tracking-[0.3em] text-muted-foreground">
          MÉTODO NYCK • TODOS OS DIREITOS RESERVADOS
        </span>
      </footer>
    </section>
  );
};

const Index = () => {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <StorySection />
      <Marquee />
      <Transformations />
      <SocialProof />
      <ImpactQuote />
      <Story />
      <Learn />
      <Objections />
      <Offer />
      <FinalCta />
    </main>
  );
};

export default Index;
