import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TestShowcase() {
  const tests = [
    {
      id: "big_five_visual",
      name: "Image-Based Big Five",
      measures: "Personality tendencies",
      input: "Image pair choice",
      output: "Personality map",
      gradient: "from-blue-500/20 to-cyan-500/20",
      border: "group-hover:border-blue-500/50",
      icon: "🧩"
    },
    {
      id: "perceived_stress",
      name: "Perceived Stress",
      measures: "Mental load & pressure",
      input: "Prompts + Visuals",
      output: "Stress sensitivity",
      gradient: "from-orange-500/20 to-red-500/20",
      border: "group-hover:border-orange-500/50",
      icon: "⚡"
    },
    {
      id: "mind_in_eyes",
      name: "Mind in the Eyes",
      measures: "Empathy & awareness",
      input: "Facial eye images",
      output: "Empathy score",
      gradient: "from-purple-500/20 to-pink-500/20",
      border: "group-hover:border-purple-500/50",
      icon: "👁️"
    },
    {
      id: "visual_ambiguity",
      name: "Visual Ambiguity",
      measures: "Cognitive flexibility",
      input: "Ambiguous images",
      output: "Flexibility signal",
      gradient: "from-green-500/20 to-emerald-500/20",
      border: "group-hover:border-green-500/50",
      icon: "🌫️"
    },
    {
      id: "thematic",
      name: "Thematic Interpretation",
      measures: "Emotional needs",
      input: "Scene interpretation",
      output: "Motivational orientation",
      gradient: "from-gray-500/20 to-slate-500/20",
      border: "group-hover:border-gray-500/50",
      icon: "🖼️"
    }
  ];

  return (
    <section className="py-32 bg-black relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        <div className="mb-20 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-purple-300 mb-4 backdrop-blur-sm"
          >
            SCIENCE MEETS DESIGN
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white"
          >
            Core Assessments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400 max-w-2xl font-light leading-relaxed"
          >
            A curated suite of psychological instruments re-engineered for the digital age.
            Visual, intuitive, and deeply insightful.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: i * 0.05 }}
              className={`group relative p-8 rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden transition-all duration-500 ${test.border}`}
            >
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${test.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl">{test.icon}</div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <ArrowUpRight className="text-white/50 w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-white transition-colors">{test.name}</h3>
                <p className="text-gray-400 font-medium mb-6 group-hover:text-white/80 transition-colors">{test.measures}</p>

                <div className="space-y-3 text-sm border-t border-white/10 pt-6">
                  <div className="flex justify-between">
                    <span className="text-gray-500 group-hover:text-white/60">Input</span>
                    <span className="font-medium text-gray-400 group-hover:text-white">{test.input}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 group-hover:text-white/60">Output</span>
                    <span className="font-medium text-gray-400 group-hover:text-white">{test.output}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Coming Soon Card */}
          <div className="p-8 rounded-[2rem] border border-dashed border-white/10 bg-transparent flex flex-col items-center justify-center text-center hover:bg-white/[0.02] transition-colors group">
            <span className="block text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-500">🚀</span>
            <p className="text-gray-500 font-medium group-hover:text-gray-300 transition-colors">Researching new<br />methodologies...</p>
          </div>

        </div>

        <div className="mt-20 text-center">
          <Link to="/auth/login" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-all transform hover:scale-105">
            Take the Full Assessment
          </Link>
          <p className="mt-6 text-xs text-gray-600 font-mono uppercase tracking-widest">Scientific References Available upon Request</p>
        </div>

      </div>
    </section>
  );
}

