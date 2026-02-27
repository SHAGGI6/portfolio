import { ExternalLink, GraduationCap, Code2 } from 'lucide-react';

const projects = [
  {
    title: 'Mydoula.by',
    url: 'https://mydoula.by/',
    description: 'Сайт доулы: услуги, отзывы, заявки, онлайн-оплата bePaid, уведомления в Telegram.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind', 'bePaid'],
  },
  {
    title: 'Electrolife',
    url: 'https://electrolife2017.ru/',
    description: 'Сайт компании по электромонтажу и электротехнике.',
    stack: ['React', 'TypeScript', 'Tailwind'],
  },
];

const skills = [
  'React 18',
  'TypeScript',
  'Tailwind CSS',
  'shadcn/ui',
  'Supabase',
  'PostgreSQL',
  'Edge Functions',
  'REST API',
  'Vite',
];

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Frontend-разработчик
          </h1>
          <p className="text-slate-300 text-lg mb-8">
            Разработка SPA на React 18 и TypeScript. Стилизация через Tailwind CSS и shadcn/ui.
            Backend на Supabase (PostgreSQL, Auth, Edge Functions). Интеграция платёжной системы
            bePaid, уведомления в Telegram.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-white/10 text-sm text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Projects */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            <Code2 size={28} className="text-primary-500" />
            Мои сайты
          </h2>
          <div className="space-y-6">
            {projects.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 mt-2 text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-primary-50 text-primary-700 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ExternalLink
                    size={20}
                    className="text-slate-400 group-hover:text-primary-500 flex-shrink-0"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 px-4 bg-slate-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <GraduationCap size={28} className="text-primary-500" />
            Образование
          </h2>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <p className="font-semibold text-slate-900">МГУ им. А.А. Кулешова</p>
            <p className="text-slate-600 mt-1">3 курс, 2027</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer className="py-12 px-4 bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-slate-400 text-sm">
            Портфолио · React · TypeScript · Supabase
          </p>
        </div>
      </footer>
    </div>
  );
}
