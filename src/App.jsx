import './App.css'
import './index.css'
import CertificateCard from "./components/CertificateCard";
import { FaDocker, FaGitAlt, FaReact, FaJava, FaVuejs, FaHtml5, FaCss3Alt, FaBootstrap} from "react-icons/fa";
import { SiSpringboot, SiVuedotjs, SiTailwindcss, SiMysql, SiJavascript, SiGrafana, SiScrumalliance } from "react-icons/si";
import { DiDotnet } from "react-icons/di";
import { VscAzure } from "react-icons/vsc";
import sqlPdf from "./assets/certificates/SQL-LUISCHIPANA.pdf";
import mlPdf from "./assets/certificates/MACHINE-LUISCHIPANA.pdf";
import reactPdf from "./assets/certificates/REACT-LUISCHIPANA.pdf";
import powerPdf from "./assets/certificates/POWER-BI-LUISCHIPANA.pdf"
import phpImg from "./assets/certificates/php.pdf"
import JavaScriptImg from "./assets/certificates/JavaScript.pdf"
import pythonImg from "./assets/certificates/Python.pdf"
import nodeImg from "./assets/certificates/node.pdf"
import inglesImg from "./assets/certificates/Ingles.png"
import oracleImg from "./assets/certificates/java.png"
import dockerPdf from "./assets/certificates/Docker.pdf"
import gitPDf from "./assets/certificates/Git.pdf"
import flutterPDf from "./assets/certificates/Flutter.pdf"
import springPDf from "./assets/certificates/SpringBoot.pdf"

function main(){
  const technologiesname = [
    'ASP.NET Framework 4.8',
    'C#',
    'SQL Server',
    'MySql',
    'Oracle',
    'Spring Boot',
    'Java',
    'JWT',
    'Azure DevOps',
    'Azure Function',
    'Pipelines',
    'React',
    'Vue',
    'Java Script',
    'Tailwind CSS',
    'Bootstrap',
    'HTML',
    'CSS',
    'Git',
    'Grafana k6',
    'SOLID',
    'Scrum',
    'Agile'
  ]

  const technologies = [
    {
      name: ".NET",
      icon: <DiDotnet />
    },
    {
      name: "C#",
    },
    {
      name: "SQL Server",
    },
    {
      name: "MySQL",
      icon: <SiMysql />
    },
    {
      name: "Oracle",
    },
    {
      name: "Spring Boot",
      icon: <SiSpringboot />
    },
    {
      name: "Java",
      icon: <FaJava />
    },
    {
      name: "JWT"
    },
    {
      name: "Azure DevOps",
      icon: <VscAzure />
    },
    {
      name: "Azure Function",
      icon: <VscAzure />
    },
    {
      name: "Pipelines",
      icon: <VscAzure />
    },
    {
      name: "React",
      icon: <FaReact />
    },
    {
      name: "Vue",
      icon: <FaVuejs />
    },
    {
      name: "Vue",
      icon: <SiVuedotjs />
    },
    {
      name: "JavaScript",
      icon: <SiJavascript />
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />
    },
    {
      name: "Bootstrap",
      icon: <FaBootstrap />
    },
    {
      name: "HTML",
      icon: <FaHtml5 />
    },
    {
      name: "CSS",
      icon: <FaCss3Alt />
    },
    {
      name: "Git",
      icon: <FaGitAlt />
    },
    {
      name: "Grafana k6",
      icon: <SiGrafana />
    },
    {
      name: "SOLID"
    },
    {
      name: "Scrum",
      icon: <SiScrumalliance />
    },
    {
      name: "Agile"
    },
    {
      name: "Docker",
      icon: <FaDocker/>
    }
  ];

  //const redes = [
  //  {email : 'luis13china@gmail.com'},
  //  {linekdin : 'https://www.linkedin.com/in/froilan-luis-chipana-urbina/'},
  //  {git : 'https://github.com/LuisCH-U'},
  //]
  
  const projects = [
    {
      title:'Portal Académico - EVA',
      description : 'Plataforma educativa empresarial migrada de .NET Core 3.1 a .NET 8, desarrollando APIs REST e integraciones modernas con Vue.js bajo principios SOLID y metodologías ágiles.',
      tech : ['.NET 8', 'Vue.js', 'Tailwind CSS', 'TypeScript', 'Azure DevOps', 'Docker', 'Functions', 'Pipelines', 'JWT', 'SOLID', 'SCRUM', 'Dapper', 'Arquitectura Monolitica', 'DDD'],
      route : ''
    },
    {
      title: 'ERP Empresarial',
      description:
        'Sistema ERP corporativo desarrollado con ASP.NET MVC y SQL Server para la gestión de finanzas, almacén, planillas, contabilidad y ventas.',
      tech: ['ASP.NET Framework MVC', 'SQL Server', 'JWT', 'Bootstrap', 'HTML', 'CSS', 'JS', 'Git', 'Entity Framework', 'Dapper'],
      route : ''
    },
    {
      title: 'API REST con Spring Boot',
      description:
        'API backend empresarial con autenticación JWT, arquitectura por capas y documentación Swagger para integración de servicios.',
      tech: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'Swagger'],
      route : ''
    },
    {
      title: 'Optimización SQL Server',
      description:
        'Optimización de consultas, stored procedures y procesos batch empresariales, mejorando tiempos de respuesta y rendimiento en SQL Server.',
      tech: ['SQL Server', 'Performance Tuning', 'Execution Plans', 'Indexes', 'Functions', 'Backups'],
      route : ''
    },
    {
      title:'Tienda Oxxo - Market',
      description : 'E-commerce orientado a compras online con integración de pasarela de pagos y gestión de envíos.',
      tech : ['PHP', 'MySQL', 'Git', 'HTML', 'CSS'],
      route : 'https://github.com/LuisCH-U/oxxo.com'
    },
    {
      title:'Generador de PDFs Masivos',
      description : 'Servicio automatizado para generación masiva de PDFs utilizando plantillas dinámicas y datos obtenidos desde SQL Server.',
      tech : ['.NET 8', 'Worker Service', 'HTML', 'CSS', 'Git'],
      route : 'https://github.com/LuisCH-U/ServiceGenerator'
    },
    {
      title:'Resultados ONPE - Java',
      description : 'Aplicación para visualización de resultados electorales organizados por regiones y estadísticas.',
      tech : ['Java', 'HTML', 'CSS', 'SQL Server', 'Git'],
      route : 'https://github.com/LuisCH-U/EF_ONPE_-_java'
    },
    {
      title:'Resultados ONPE - ASP.NET',
      description : 'Sistema web para visualización interactiva de resultados electorales por regiones.',
      tech : ['ASP.NET', 'HTML', 'CSS', 'Git', 'SmarterASP', 'Hostinger'],
      route : 'https://github.com/LuisCH-U/Web_Onpe-2023'
    },
    {
      title:'CineStar - Web Service',
      description : 'Sistema de gestión de cartelera de películas y reserva de butacas mediante servicios web.',
      tech : ['WinForms', 'C#', 'Git', 'SQL Server'],
      route : 'https://github.com/LuisCH-U/Web_CineStar.WF'
    },
    {
      title:'CineStar - JavaScript',
      description : 'Aplicación web para consulta de películas, horarios y disponibilidad de butacas.',
      tech : ['JavaScript', 'HTML', 'CSS', 'SQL Server'],
      route : 'https://github.com/LuisCH-U/CineStar_JS'
    },
    {
      title:'Marcado de Asistencia',
      description : 'Aplicación Mobile de Marcado de Asistecnia de manera autoamtica para Android con dias y horario programable',
      tech : ['Android', 'Kotlin', 'Intellij IDE', 'Firebase', 'Google Cloud', 'Java'],
      route : 'https://github.com/LuisCH-U/Asistencia_Automatica'
    },
    {
      title:'',
      description : '',
      tech : ['', '', '', '', ''],
      route : ''
    },
    {
      title:'',
      description : '',
      tech : ['', '', '', '', ''],
      route : ''
    },
    {
      title:'',
      description : '',
      tech : ['', '', '', '', ''],
      route : ''
    }
  ];

  const experience = [
    {
      company: 'InLearning Institutos',
      role: 'Back-End Developer',
      period: 'Sep 2024 - Actualidad',
      details: [
        'Migración de .NET 3 a .NET 8',
        'Integración Microsoft Graph y Microsoft 365',
        'Docker y Docker Compose',
        'APIs REST + SQL Server',
        'Optimización de rendimiento',
        'Grafana k6',
        'Azure DevOps + Git',
        'Desplieges por pipelines',
        'Azure Functios',
        'Arquitectura Monolithic'
      ]
    },
    {
      company: 'Procesos & Sistemas',
      role: 'Full Stack – Analista ERP',
      period: '2023 - 2024',
      details: [
        'Desarrollo ERP',
        'ASP.NET MVC',
        'Soporte y análisis de requerimientos.',
        'ETL con SSIS',
        'SQL Server',
        'Arquitecturas escalables',
        'Implementaciones empresariales'
      ]
    },
    {
      company: 'Universidad Nacional Mayor de San Marcos',
      role: 'Desarrollador PHP – Administrador Portal ',
      period: '2023 - 2023',
      details: [
        'Administración de portal Facultad Industrial',
        'Manteniento en de aplicación en PHP y Servidores Linux',
        'Soporte y análisis de requerimientos.',
        'PHP con MySql',
        'SO Linux'
      ]
    },
    {
      company: 'Quipu Consult',
      role: 'Junior Developer',
      period: '2022 - 2022',
      details: [
        'Desarrollo de aplicaciones E-Commerce',
        'Implementación de mejoras en procesos administrativos',
        'Apis con .Net Core 3.1',
        'SQL Server'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6">
        <div className="
          flex items-center gap-8
          px-8 py-4
          rounded-full
          bg-white/10
          border border-white/20
          backdrop-blur-xl
          shadow-[0_8px_32px_rgba(255,255,255,0.08)]
          transition-all duration-500
          hover:bg-white/15
          hover:border-white/30
          hover:shadow-[0_8px_40px_rgba(255,255,255,0.18)]
        ">
          <h1 className="text-white font-semibold mr-4">Luis Chipana</h1>
      
          <nav className="flex items-center gap-6 text-sm text-gray-300">
      
            <a href="#home"
            className="
              px-4 py-2 rounded-full
              transition-all duration-300
              hover:bg-white/15
              hover:text-white
            "
            >
              Inicio
            </a>
      
            <a
              href="#technologies"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Tecnologías
            </a>
      
            <a
              href="#experience"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Experiencia
            </a>
      
            <a
              href="#projects"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Proyectos
            </a>
            <a
              href="#education"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Formación
            </a>
            <a
              href="#certificates"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Certificados
            </a>
            <a
              href="#skills"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Habilidades
            </a>
            <a
              href="#languages"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Idiomas
            </a>
            <a
              href="#contact"
              className="
                px-4 py-2 rounded-full
                transition-all duration-300
                hover:bg-white/15
                hover:text-white
              "
            >
              Contacto
            </a>
      
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section  id="home" className="px-6 md:px-16 pt-40 pb-20 py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
            Software Enginner
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Luis Chipana
            <span className="block text-gray-400">Urbina</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Software Engineer con experiencia en entornos corporativos y académicos, 
          especializado en desarrollo backend, optimización de bases de datos y 
          construcción de APIs empresariales. Enfocado en crear soluciones escalables, eficientes y alineadas a objetivos de negocio.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/froilan-luis-chipana-urbina/"
              target="_blank"
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/LuisCH-U"
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              GitHub
            </a>
          </div>
          </div>
          <div className="flex justify-center">
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-white/10 blur-3xl rounded-[2rem]" />
            {/* Imagen */}
            <img
              src="/profile.jpg"
              alt="Luis Chipana"
              className="
                relative
                w-80 h-80 md:w-[420px] md:h-[420px]
                object-cover
                rounded-[2rem]
                border border-white/10
                shadow-2xl
                hover:scale-105
                transition duration-500
              "
            />
          </div>
          </div>
          <div className="flex flex-wrap gap-3 mb-8">
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            .NET
          </span>
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            SQL Server
          </span>
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            APIs REST
          </span>
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            GIT
          </span><span className="px-4 py-2 bg-white/10 rounded-xl">
            Java - Spring Boot
          </span>
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            Docker
          </span>
          <span className="px-4 py-2 bg-white/10 rounded-xl">
            Azure
          </span>
          </div>  
        </div>
      </div>
      </section>

      {/* SOBRE MI */}
      <section id="about" className="px-6 md:px-16 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* LEFT */}
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
                Tecnología con propósito
              </p>
      
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
                Construyendo soluciones
                <span className="block text-gray-400">
                  preparadas para evolucionar
                </span>
              </h2>
      
            </div>
      
            {/* RIGHT */}
            <div className="
              bg-white/5
              border border-white/10
              rounded-[2rem]
              p-8
              backdrop-blur-xl
              shadow-2xl
            ">
      
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Creo en la tecnología como una herramienta capaz de transformar
                procesos complejos en soluciones simples, eficientes y escalables.
                Mi enfoque va más allá del desarrollo tradicional:
                construir plataformas preparadas para evolucionar junto a los
                desafíos tecnológicos y empresariales del futuro.
              </p>
      
              <p className="text-gray-400 leading-relaxed">
                Me interesa el desarrollo backend, la arquitectura empresarial
                y la automatización inteligente como pilares para crear sistemas
                más rápidos, conectados y sostenibles a largo plazo.
                Pero me gusta la idea de explorar mas alla de loque puedo ver 
                y enfrentarme a cada desafio que la vida enfrenta.
              </p>
      
            </div>
      
          </div>
      
        </div>
      </section>

      {/*LOGROS*/}
      <section
        id="achievements"
        className="px-6 md:px-16 py-24 border-b border-white/10"
      >
        <div className="max-w-6xl mx-auto">
      
          {/* TITLE */}
          <div className="mb-14">
      
            <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-4">
              Reconocimientos
            </p>
      
            <h2 className="text-4xl md:text-5xl font-bold">
              Logros y Becas
            </h2>
      
          </div>
      
          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-8">
      
            {/* CARD */}
            <div
              className="
                bg-white/5
                border border-white/10
                rounded-[2rem]
                p-8
                backdrop-blur-xl
                hover:border-white/20
                hover:-translate-y-2
                transition duration-500
                shadow-xl
              "
            >
      
              <div className="text-5xl mb-6">
                🎓
              </div>
      
              <h3 className="text-2xl font-bold mb-4">
                Becado por PRONABEC
              </h3>
      
              <p className="text-gray-300 leading-relaxed">
                Beneficiario del programa de becas de PRONABEC,
                reconocimiento otorgado por rendimiento académico
                y potencial profesional.
              </p>
      
            </div>
      
            {/* CARD */}
            <div
              className="
                bg-white/5
                border border-white/10
                rounded-[2rem]
                p-8
                backdrop-blur-xl
                hover:border-white/20
                hover:-translate-y-2
                transition duration-500
                shadow-xl
              "
            >
      
              <div className="text-5xl mb-6">
                🌎
              </div>
      
              <h3 className="text-2xl font-bold mb-4">
                Media beca de Inglés
              </h3>
      
              <p className="text-gray-300 leading-relaxed">
                Beneficiario de media beca académica para estudios
                de inglés en SISE, fortaleciendo habilidades de comunicación
                y desarrollo profesional internacional.
              </p>
      
            </div>
      
          </div>
      
        </div>
      </section>

      {/* TECNOLOGIAS */}
      <section id="technologies" className="px-6 md:px-16 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">
            Tecnologías
          </h2>
      
          <div className="relative overflow-hidden">
            <div className="flex gap-6 animate-scroll w-max">
              {[...technologies, ...technologies].map((tech, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl whitespace-nowrap hover:bg-white/10 transition"
                >
                  <span className="text-cyan-400 text-2xl">
                    {tech.icon}
                  </span>
      
                  <span className="text-lg">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section id="experience" className="px-6 md:px-16 py-20 bg-white/[0.03]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Experiencia</h2>

          <div className="space-y-8">
            {experience.map((item) => (
              <div
                key={item.company}
                className="p-8 rounded-3xl bg-white/5 border border-white/10"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-semibold">{item.role}</h3>
                    <p className="text-gray-400">{item.company}</p>
                  </div>

                  <span className="text-sm text-gray-400">{item.period}</span>
                </div>

                <ul className="space-y-2 text-gray-300">
                  {item.details.map((detail, index) => (
                    <li key={index}>• {detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="projects" className="px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Proyectos</h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:translate-y-[-5px] transition duration-300"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 rounded-xl bg-white/10 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.route && (
                <p className="text-gray-300 p-4 text-center">
                  <a href={project.route} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-2 rounded-xl bg-white text-black font-semibold hover:scale-105 transition">
                  Ver GitHub </a>
                </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMACION */}
      <section id="education" className="px-6 md:px-16 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
      
          <h2 className="text-4xl font-bold mb-12">
            Formación
          </h2>
      
          <div className="grid md:grid-cols-2 gap-8">
      
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-2">
                Instituto SISE
              </h3>
      
              <p className="text-gray-400">
                Profesional Desarrollo de Sistemas de Información
              </p>
            </div>
      
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-2">
                Oracle Alura
              </h3>
      
              <p className="text-gray-400">
                Profesional Back-End Developer
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-2">
                Idat
              </h3>
      
              <p className="text-gray-400">
                Sql Avanzado
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-2">
                Zegel
              </h3>
      
              <p className="text-gray-400">
                Machine Learning - Power BI Avanzado
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-semibold mb-2">
                Codigo Facilito
              </h3>
      
              <p className="text-gray-400">
                Docker - Node JS - Python
              </p>
            </div>
      
          </div>
        </div>
      </section>

      {/* CERTIFICACIONES */}
      <section id="certificates" className="px-6 md:px-16 py-20 bg-white/[0.03]">
      <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Certificaciones</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <CertificateCard title="SQL Avanzado" issuer="Idat - Intercorp" file={sqlPdf}/>
      
            <CertificateCard title="Machine Learning" issuer="Zegel Virtual" file={mlPdf}/>
      
            <CertificateCard title="React Profesional" issuer="Código Facilito" file={reactPdf}/>
            
            <CertificateCard title="Power BI" issuer="Zegel Virtual" file={powerPdf}/>
            
            <CertificateCard title="Python" issuer="Código Facilito" file={pythonImg}/>
            
            <CertificateCard title="PHP" issuer="Código Facilito" file={phpImg}/>
            
            <CertificateCard title="Node JS" issuer="Código Facilito" file={nodeImg}/>

            <CertificateCard title="Java Script" issuer="Código Facilito" file={JavaScriptImg}/>

            <CertificateCard title="Ingles Intermedio" issuer="SISE" file={inglesImg}/>

            <CertificateCard title="Java y Spring Boot" issuer="Oracle" file={oracleImg}/>

            <CertificateCard title="Docker" issuer="Código Facilito" file={dockerPdf}/>
            
            <CertificateCard title="Git" issuer="Código Facilito" file={gitPDf}/>
            
            <CertificateCard title="Flutter" issuer="Código Facilito" file={flutterPDf}/>
            
            <CertificateCard title="Sping Boot" issuer="Código Facilito" file={springPDf}/>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section id="skills" className="px-6 md:px-16 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
      
          <h2 className="text-4xl font-bold mb-12">
            Habilidades
          </h2>
      
          <div className="grid md:grid-cols-2 gap-10">
      
            {/* Técnicas */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-6">
                Técnicas
              </h3>
      
              <div className="flex flex-wrap gap-3">
                {[
                  '.NET',
                  'SQL Server',
                  'Docker',
                  'Java',
                  'Spring Boot',
                  'Azure DevOps',
                  'JWT',
                  'REST APIs',
                  'Oracle',
                  'Azure Function',
                  'Pipelines',
                  'SOLID',
                  'ITIL v4',
                  'Kotlin',
                  'PHP',
                  'React',
                  'ETL'
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-xl bg-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
      
            {/* Blandas */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-6">
                Blandas
              </h3>
      
              <div className="flex flex-wrap gap-3">
                {[
                  'Comunicación',
                  'Colaboración',
                  'Interes',
                  'Trabajo en equipo',
                  'Resolución de problemas',
                  'Adaptabilidad',
                  'Liderazgo'
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-xl bg-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
      
          </div>
        </div>
      </section>

      {/*Idiomas */}
      <section id="languages" className="px-6 md:px-16 py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto">
      
          <h2 className="text-4xl font-bold mb-12">
            Idiomas
          </h2>
      
          <div className="flex flex-wrap gap-6">
      
            <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
              Español — Nativo
            </div>
      
            <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
              Inglés — Intermedio
            </div>
      
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section  id="contact" className="px-6 md:px-16 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Trabajemos juntos</h2>

          <p className="text-gray-300 text-lg mb-10 leading-relaxed">
            Disponible para proyectos, oportunidades laborales y colaboración
            en desarrollo backend y sistemas empresariales.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:luis13chipana@gmail.com"
              className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
            >
              Contactarme
            </a>

            <a
              href="https://github.com/LuisCH-U?tab=repositories"
              target="_blank"
              className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
            >
              Ver GitHub
            </a>
          </div>
        </div>
      </section>
      
      <footer className="px-6 md:px-16 py-10 text-center text-gray-500">
        © {new Date().getFullYear()} Luis Chipana Urbina — Software Engineer - Palabras son palabras, hechos son hechos
      </footer>
    </div>
    
  );
}

export default main

/*
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
*/
