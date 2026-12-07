import Reveal from './Reveal';

export default function Projects() {
 const projects = [
  {
   title: "Cognix AI: Modular AI Agent",
   description: "A locally hosted AI agent with conversation memory, custom instructions, tool calling, and responses grounded in personal documents.",
   tags: ["Python", "Ollama", "Qwen3:4B", "OpenAI"],
   link: "https://github.com/SubhaM-Giri4/Cognix_AI"
  },
  {
   title: "Maternal and Fetal Health Risk Prediction",
   description: "A machine learning application that predicts maternal and fetal health risk and provides prediction scores, reports, and health information.",
   tags: ["Python", "scikit learn", "Pandas", "Flask", "Matplotlib", "Joblib"],
   link: "https://github.com/SubhaM-Giri4"
  },
  {
   title: "Nirvanika",
   description: "A mental health platform with self assessment tools, open blogging, and a resource hub designed to make mental health information easier to access.",
   tags: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "OpenAI"],
   link: "http://nirvanika.netlify.app/"
  },
  {
   title: "SwaagatInn",
   description: "A travel platform designed to provide immersive experiences and make trip planning easier.",
   tags: ["JavaScript", "Node.js", "Express.js", "MongoDB", "EJS", "Passport.js", "OpenAI API"],
   link: "https://swaagatinn.onrender.com"
  },
  {
   title: "QBlogs",
   description: "A blogging backend with REST APIs for managing posts, users, and categories.",
   tags: ["Node.js", "Express.js", "MongoDB", "JavaScript", "CSS"],
   link: "https://github.com/SubhaM-Giri4/QBlogs"
  },
  {
   title: "Synaptic AI Chess",
   description: "An AI chess project focused on building strategic gameplay for a challenge between a player and an intelligent opponent.",
   tags: ["AI", "JavaScript"],
   link: "https://github.com/SubhaM-Giri4/Synaptic_AI_Chess"
  }
 ];

 return (
  <Reveal>
   <div id='projects' className='w-full max-w-6xl mt-24 text-center'>
    <div className='bg-black dark:bg-white dark:text-black text-white px-4 py-1 rounded-full text-sm inline-block'>Featured Projects</div>
    <h2 className='text-4xl font-bold mt-4'>Check out my work</h2>
    <div className='grid md:grid-cols-2 gap-10 mt-10'>
     {projects.map((project) => (
      <Reveal key={project.title}>
       <a href={project.link} target='_blank' rel='noopener noreferrer' className='block border dark:border-gray-700 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 shadow-md hover:shadow-xl'>
        <div className='h-32 bg-gradient-to-br from-purple-600 to-indigo-900 flex items-center justify-center px-6'>
         <h3 className='text-2xl font-bold text-white'>{project.title}</h3>
        </div>
        <div className='p-5 text-left'>
         <p className='opacity-70 mt-2'>{project.description}</p>
         <div className='flex flex-wrap gap-2 mt-4'>
          {project.tags.map((tag) => <span key={tag} className='bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full text-sm'>{tag}</span>)}
         </div>
        </div>
       </a>
      </Reveal>
     ))}
    </div>
   </div>
  </Reveal>
 );
}
