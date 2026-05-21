import { useState } from "react";
import "./App.css";

const DOMAINS = [
  {id:"Fundamentals",label:"Fundamentals of AI/ML",pct:20,color:"#378ADD",badge:"badge-blue"},
{id:"GenAI",label:"Generative AI concepts",pct:24,color:"#7F77DD",badge:"badge-purple"},
{id:"FM",label:"Foundation Models",pct:28,color:"#1D9E75",badge:"badge-teal"},
{id:"Responsible",label:"Responsible AI",pct:14,color:"#BA7517",badge:"badge-amber"},
{id:"Security",label:"Security & Governance",pct:14,color:"#D85A30",badge:"badge-coral"},
];

const QUESTIONS = [
  {d:"Fundamentals",q:"¿Qué tipo de aprendizaje automático utiliza datos etiquetados para entrenar modelos?",opts:["Aprendizaje no supervisado","Aprendizaje por refuerzo","Aprendizaje supervisado","Transfer learning"],a:2,exp:"El aprendizaje supervisado usa pares (entrada, etiqueta) para que el modelo aprenda a mapear inputs a outputs correctos."},
  {d:"Fundamentals",q:"¿Cuál de los siguientes es un ejemplo de tarea de clasificación?",opts:["Predecir el precio de una casa","Detectar si un email es spam o no","Agrupar clientes por comportamiento","Generar texto nuevo"],a:1,exp:"Clasificación binaria: el modelo predice una clase discreta (spam / no spam)."},
  {d:"Fundamentals",q:"¿Qué significa 'overfitting' en un modelo de ML?",opts:["El modelo es demasiado simple","El modelo aprende ruido del entrenamiento y falla en datos nuevos","El modelo tarda demasiado en entrenarse","El dataset de entrenamiento es muy pequeño"],a:1,exp:"Overfitting: el modelo memoriza los datos de entrenamiento pero no generaliza a datos no vistos."},
{d:"GenAI",q:"¿Qué es un Large Language Model (LLM)?",opts:["Un modelo que solo procesa imágenes","Un modelo entrenado con grandes cantidades de texto para generar lenguaje","Una base de datos de texto","Un sistema experto basado en reglas"],a:1,exp:"Los LLMs son redes neuronales entrenadas en corpus masivos de texto para generar, resumir o traducir lenguaje natural."},
{d:"GenAI",q:"¿Qué técnica consiste en proporcionar ejemplos en el prompt para guiar al LLM?",opts:["Fine-tuning","Few-shot prompting","RAG","RLHF"],a:1,exp:"Few-shot prompting incluye ejemplos dentro del prompt para que el modelo entienda el patrón esperado sin necesidad de reentrenamiento."},
{d:"GenAI",q:"¿Qué es 'hallucination' en el contexto de los LLMs?",opts:["Cuando el modelo genera respuestas lentas","Cuando el modelo genera información falsa con confianza","Cuando el modelo no puede procesar el input","Cuando el contexto es demasiado largo"],a:1,exp:"Hallucination: el LLM produce información incorrecta o inventada presentada como si fuera factual."},
{d:"FM",q:"¿Qué servicio de AWS permite usar Foundation Models via API sin gestionar infraestructura?",opts:["Amazon SageMaker","Amazon Bedrock","Amazon Rekognition","AWS Lambda"],a:1,exp:"Amazon Bedrock ofrece acceso a FMs de proveedores como Anthropic, AI21, Cohere, etc., mediante una API unificada."},
{d:"FM",q:"¿Qué es el fine-tuning de un Foundation Model?",opts:["Cambiar la arquitectura del modelo","Ajustar los pesos del modelo con datos específicos del dominio","Comprimir el modelo para hacerlo más pequeño","Escalar el modelo a más parámetros"],a:1,exp:"Fine-tuning actualiza los pesos de un FM pre-entrenado usando un dataset más pequeño y específico para mejorar su rendimiento en tareas concretas."},
{d:"FM",q:"¿Qué significa RAG?",opts:["Un tipo de red neuronal recurrente","Combinar recuperación de documentos con generación de texto","Un método de compresión de modelos","Una técnica de evaluación de LLMs"],a:1,exp:"RAG recupera documentos relevantes de una base de conocimiento y los incluye en el contexto del LLM para generar respuestas más precisas."},
{d:"Responsible",q:"¿Cuál de estos es un principio clave de la IA responsable según AWS?",opts:["Maximizar la velocidad de inferencia","Explicabilidad y transparencia del modelo","Usar siempre modelos propietarios","Minimizar costes de entrenamiento"],a:1,exp:"La IA responsable incluye fairness, explicabilidad, privacidad, seguridad y transparencia."},
{d:"Responsible",q:"¿Qué es el 'bias' en modelos de ML?",opts:["Un error de programación","Tendencia sistemática del modelo a producir resultados injustos","Alta tasa de error en entrenamiento","Falta de datos de entrenamiento"],a:1,exp:"El sesgo (bias) en ML ocurre cuando el modelo refleja patrones injustos presentes en los datos de entrenamiento."},
{d:"Security",q:"¿Qué servicio AWS ayuda a detectar datos sensibles (PII) en datasets?",opts:["AWS Shield","Amazon Macie","Amazon Inspector","AWS WAF"],a:1,exp:"Amazon Macie usa ML para descubrir, clasificar y proteger datos sensibles como PII almacenados en S3."},
{d:"Security",q:"¿Qué es el 'prompt injection' en el contexto de LLMs?",opts:["Técnica para optimizar prompts","Ataque que manipula el LLM mediante instrucciones maliciosas en el input","Método para comprimir prompts largos","Técnica de few-shot learning"],a:1,exp:"Prompt injection: un atacante inserta instrucciones en el input para manipular el comportamiento del LLM."},
];

const FLASHCARDS = [
  {d:"Fundamentals",q:"¿Qué es el bias-variance tradeoff?",a:"Equilibrio entre sesgo (error por suposiciones incorrectas) y varianza (sensibilidad al ruido). Modelos simples = alto bias, modelos complejos = alta varianza."},
  {d:"Fundamentals",q:"¿Diferencia entre regresión y clasificación?",a:"Regresión predice valores continuos (precio, temperatura). Clasificación predice categorías discretas (spam/no spam)."},
  {d:"Fundamentals",q:"¿Qué es cross-validation?",a:"Técnica para evaluar modelos dividiendo el dataset en k pliegues, entrenando en k-1 y validando en el restante, rotando k veces."},
{d:"GenAI",q:"¿Qué es un transformer?",a:"Arquitectura de red neuronal basada en mecanismos de atención (self-attention). Base de la mayoría de LLMs modernos (GPT, Claude, Gemini)."},
{d:"GenAI",q:"¿Qué es el contexto (context window) de un LLM?",a:"Cantidad máxima de tokens que el modelo puede procesar en una sola llamada. Modelos modernos tienen ventanas de 100k-200k tokens."},
{d:"GenAI",q:"¿Qué es temperature en la generación de texto?",a:"Parámetro que controla la aleatoriedad: temperature=0 da respuestas deterministas, temperature alta aumenta creatividad."},
{d:"GenAI",q:"¿Qué es RLHF?",a:"Reinforcement Learning from Human Feedback: técnica de fine-tuning donde humanos evalúan respuestas para entrenar un reward model."},
{d:"FM",q:"¿Qué Foundation Models ofrece Amazon Bedrock?",a:"Anthropic Claude, AI21 Jurassic, Cohere, Meta Llama, Mistral, Stability AI, Amazon Titan. Acceso via API unificada."},
{d:"FM",q:"¿Qué es embeddings en el contexto de ML?",a:"Representación vectorial densa de datos en un espacio continuo. Elementos semánticamente similares tienen vectores cercanos."},
{d:"FM",q:"¿Qué es un vector store?",a:"Base de datos optimizada para almacenar y buscar embeddings por similitud. Usada en pipelines RAG. Ej: Amazon OpenSearch, Pinecone."},
{d:"Responsible",q:"¿Qué es la explicabilidad en ML?",a:"Capacidad de entender y justificar por qué un modelo tomó una decisión. Herramienta AWS: Amazon SageMaker Clarify."},
{d:"Responsible",q:"¿Qué es fairness en IA?",a:"Que el modelo no discrimine injustamente entre grupos. Se mide con métricas de equidad y se corrige en datos o modelo."},
{d:"Security",q:"¿Qué es AWS IAM en contexto ML?",a:"Identity and Access Management: controla quién puede acceder a qué recursos de ML. Principio de mínimo privilegio."},
{d:"Security",q:"¿Qué es el data poisoning en ML?",a:"Ataque donde se inyectan datos maliciosos en el dataset de entrenamiento para alterar el comportamiento del modelo."},
{d:"GenAI",q:"¿Qué es Chain-of-Thought prompting?",a:"Técnica que instruye al LLM a razonar paso a paso antes de dar la respuesta final. Mejora resultados en razonamiento."},
];

const NOTES = [
  {d:"Fundamentals",title:"Tipos de ML",content:"Supervisado (con etiquetas), No supervisado (clustering), Por refuerzo (agente + recompensa), Semi-supervisado (pocos datos etiquetados)."},
  {d:"Fundamentals",title:"Ciclo de vida de un proyecto ML",content:"Definir problema → Recolectar datos → Preprocesar → Entrenar → Evaluar (accuracy, F1, AUC) → Desplegar → Monitorizar."},
  {d:"Fundamentals",title:"Servicios AWS para ML",content:"Amazon SageMaker, Amazon Rekognition (visión), Amazon Comprehend (NLP), Amazon Forecast (series temporales), Amazon Personalize (recomendaciones)."},
  {d:"GenAI",title:"Prompting técnicas clave",content:"Zero-shot (sin ejemplos), Few-shot (con ejemplos), Chain-of-Thought (paso a paso), System prompt (instrucciones de rol)."},
  {d:"GenAI",title:"Casos de uso Generative AI",content:"Generación de texto/código, resumen, traducción, Q&A, chatbots, generación de imágenes, síntesis de audio."},
{d:"FM",title:"Amazon Bedrock: conceptos clave",content:"API unificada para FMs. Soporta fine-tuning. Knowledge Bases para RAG. Agents para workflows multi-paso."},
{d:"FM",title:"Evaluación de FMs",content:"Métricas: BLEU (traducción), ROUGE (resumen), BERTScore (semántica). Evaluación humana para calidad subjetiva."},
{d:"Responsible",title:"Dimensiones de IA Responsable AWS",content:"Fairness, Explicabilidad, Privacidad, Seguridad, Robustez, Transparencia, Gobernanza. SageMaker Clarify detecta bias."},
{d:"Security",title:"Seguridad en ML en AWS",content:"Encriptar datos en reposo (S3 SSE-KMS) y en tránsito (TLS). IAM least-privilege. Amazon Macie para PII. VPC para aislamiento."},
{d:"Security",title:"Model Cards",content:"Documentan propósito, datos de entrenamiento, limitaciones y métricas de un modelo. Importante para compliance y auditoría."},
];

const BADGE = {
  Fundamentals:"badge-blue", GenAI:"badge-purple", FM:"badge-teal", Responsible:"badge-amber", Security:"badge-coral"
};

export default function App() {
  const [tab, setTab] = useState("tracker");
  const [quizPool, setQuizPool] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalWrong, setTotalWrong] = useState(0);
  const [domainProgress, setDomainProgress] = useState(
    Object.fromEntries(DOMAINS.map(d => [d.id, {correct:0, total:0}]))
  );
  const [currentFC, setCurrentFC] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcEasy, setFcEasy] = useState(0);
  const [fcHard, setFcHard] = useState(0);
  const [fcSeen, setFcSeen] = useState(new Set());
  const [notesFilter, setNotesFilter] = useState("all");

  function startQuiz() {
    setQuizPool([...QUESTIONS].sort(() => Math.random() - 0.5));
    setCurrentQ(0);
    setAnswered(false);
    setSelected(null);
  }

  function selectAnswer(i) {
    if (answered) return;
    setAnswered(true);
    setSelected(i);
    const q = quizPool[currentQ];
    const isCorrect = i === q.a;
    setTotalCorrect(c => c + (isCorrect ? 1 : 0));
    setTotalWrong(c => c + (isCorrect ? 0 : 1));
    setDomainProgress(prev => ({
      ...prev,
      [q.d]: { correct: prev[q.d].correct + (isCorrect ? 1 : 0), total: prev[q.d].total + 1 }
    }));
  }

  function nextQuestion() {
    setCurrentQ(q => q + 1);
    setAnswered(false);
    setSelected(null);
  }

  function flipCard() { setFcFlipped(f => !f); }

  function fcNav(dir) {
    const next = (currentFC + dir + FLASHCARDS.length) % FLASHCARDS.length;
    setCurrentFC(next);
    setFcFlipped(false);
    setFcSeen(s => new Set([...s, next]));
  }

  function fcRate(r) {
    if (r === "easy") setFcEasy(e => e + 1);
    else setFcHard(h => h + 1);
    fcNav(1);
  }

  const total = totalCorrect + totalWrong;
  const rate = total > 0 ? Math.round((totalCorrect / total) * 100) + "%" : "—";
  const covered = DOMAINS.filter(d => domainProgress[d.id].total > 0).length;
  const fc = FLASHCARDS[currentFC];
  const fcDom = DOMAINS.find(d => d.id === fc.d);
  const filteredNotes = notesFilter === "all" ? NOTES : NOTES.filter(n => n.d === notesFilter);

  return (
    <div className="app">
    <div className="header">
    <div>
    <div className="header-title">AWS AI Practitioner</div>
    <div className="header-sub">AIF-C01 — Study Hub</div>
    </div>
    <span className="badge badge-amber">Exam prep</span>
    </div>

    <div className="tabs">
    {["tracker","quiz","flashcards","notes"].map(t => (
      <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => { setTab(t); if(t==="quiz" && quizPool.length===0) startQuiz(); }}>
      {t.charAt(0).toUpperCase() + t.slice(1)}
      </button>
    ))}
    </div>

    {tab === "tracker" && (
      <div>
      <div className="grid2">
      <div className="metric"><div className="metric-label">Preguntas respondidas</div><div className="metric-value">{total}</div><div className="metric-sub">de 65 en el examen</div></div>
      <div className="metric"><div className="metric-label">Tasa de acierto</div><div className="metric-value">{rate}</div><div className="metric-sub">objetivo: 70%</div></div>
      <div className="metric"><div className="metric-label">Flashcards repasadas</div><div className="metric-value">{fcSeen.size}</div><div className="metric-sub">de {FLASHCARDS.length} disponibles</div></div>
      <div className="metric"><div className="metric-label">Dominios cubiertos</div><div className="metric-value">{covered}/5</div><div className="metric-sub">toca estudiar todos</div></div>
      </div>
      <div className="card">
      <div className="card-title">Progreso por dominio</div>
      {DOMAINS.map(d => {
        const dp = domainProgress[d.id];
        const pct = dp.total > 0 ? Math.round((dp.correct/dp.total)*100) : 0;
        return (
          <div key={d.id} className="domain-row">
          <div className="domain-name">{d.label}</div>
          <div style={{flex:1}}><div className="progress-bar"><div className="progress-fill" style={{width: dp.total>0 ? pct+"%" : d.pct+"%", background: d.color}}/></div></div>
          <div className="domain-pct">{dp.total>0 ? pct+"%" : d.pct+"%*"}</div>
          </div>
        );
      })}
      <div className="note-text">* Porcentaje del examen (sin preguntas respondidas aún)</div>
      </div>
      <div className="card" style={{marginTop:12}}>
      <div className="card-title">Sobre el examen</div>
      <p className="card-text">90 minutos · 65 preguntas · Puntuación mínima: 700/1000<br/>Formato: opción múltiple · Precio: $100 USD</p>
      <div className="tag-row">
      {DOMAINS.map(d => <span key={d.id} className={`badge ${d.badge}`}>{d.label} {d.pct}%</span>)}
      </div>
      </div>
      </div>
    )}

    {tab === "quiz" && (
      <div>
      <div className="quiz-header">
      <div>
      <div className="quiz-domain">{quizPool[currentQ] ? DOMAINS.find(d=>d.id===quizPool[currentQ].d)?.label : "—"}</div>
      <div className="quiz-counter">Pregunta {Math.min(currentQ+1, quizPool.length)} de {quizPool.length}</div>
      </div>
      <button className="btn" onClick={startQuiz}>Nueva sesión</button>
      </div>
      {quizPool.length > 0 && currentQ < quizPool.length ? (
        <div className="card">
        <div className="question-text">{quizPool[currentQ].q}</div>
        <div>
        {quizPool[currentQ].opts.map((o, i) => {
          let cls = "quiz-option";
          if (answered) {
            if (i === quizPool[currentQ].a) cls += " correct";
            else if (i === selected) cls += " wrong";
          }
          return <button key={i} className={cls} onClick={() => selectAnswer(i)} disabled={answered}>{String.fromCharCode(65+i)}. {o}</button>;
        })}
        </div>
        {answered && <div className={`feedback ${selected === quizPool[currentQ].a ? "feedback-ok" : "feedback-err"}`}>{selected === quizPool[currentQ].a ? "Correcto. " : "Incorrecto. "}{quizPool[currentQ].exp}</div>}
        {answered && <button className="btn btn-primary" onClick={nextQuestion} style={{marginTop:12}}>Siguiente →</button>}
        </div>
      ) : (
        <div className="card"><div className="question-text">Sesión completada. ¡Bien hecho!</div><button className="btn btn-primary" onClick={startQuiz} style={{marginTop:12}}>Nueva sesión</button></div>
      )}
      <div className="quiz-score">Correctas: <span className="score-ok">{totalCorrect}</span> · Incorrectas: <span className="score-err">{totalWrong}</span></div>
      </div>
    )}

    {tab === "flashcards" && (
      <div>
      <div className="fc-header">
      <div className="fc-hint">Toca la tarjeta para voltearla</div>
      <div className="fc-counter">{currentFC+1} / {FLASHCARDS.length}</div>
      </div>
      <div className="flashcard" onClick={flipCard}>
      <div className={`fc-inner ${fcFlipped ? "flipped" : ""}`}>
      <div className="fc-front">
      <span className={`badge ${BADGE[fc.d]}`}>{fcDom?.label}</span>
      <div className="fc-question">{fc.q}</div>
      <div className="fc-hint-text">Toca para ver la respuesta</div>
      </div>
      <div className="fc-back">
      <div className="fc-answer-label">Respuesta</div>
      <div className="fc-answer">{fc.a}</div>
      </div>
      </div>
      </div>
      <div className="fc-actions">
      <button className="btn btn-danger" onClick={() => fcRate("hard")}>✗ Difícil</button>
      <button className="btn" onClick={() => fcNav(-1)}>← Anterior</button>
      <button className="btn" onClick={() => fcNav(1)}>Siguiente →</button>
      <button className="btn btn-success" onClick={() => fcRate("easy")}>✓ Fácil</button>
      </div>
      <div className="fc-stats">Fácil: {fcEasy} · Difícil: {fcHard}</div>
      </div>
    )}

    {tab === "notes" && (
      <div>
      <div className="notes-filters">
      {["all","Fundamentals","GenAI","FM","Responsible","Security"].map(f => (
        <button key={f} className={`btn ${notesFilter===f?"btn-primary":""}`} onClick={() => setNotesFilter(f)}>{f==="all"?"Todos":f}</button>
      ))}
      </div>
      {filteredNotes.map((n,i) => (
        <div key={i} className="note-item">
        <div className="note-header">
        <span className="note-title">{n.title}</span>
        <span className={`badge ${BADGE[n.d]}`}>{n.d}</span>
        </div>
        <div className="note-content">{n.content}</div>
        </div>
      ))}
      </div>
    )}
    </div>
  );
}
