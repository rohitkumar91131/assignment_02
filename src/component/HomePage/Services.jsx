import { Code2, Brain, ShieldCheck, Rocket, Workflow } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: <Code2 className="h-8 w-8 bg-gray-50 text-blue-600" />,
      title: "Custom Development",
      desc: "Tailored software solutions built for performance and scalability.",
    },
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI Integration",
      desc: "Smart automation and AI-powered tools to upgrade your workflow.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-blue-600" />,
      title: "Secure Systems",
      desc: "Enterprise-grade security to protect your data and infrastructure.",
    },
    {
      icon: <Rocket className="h-8 w-8 text-blue-600" />,
      title: "Product Launch",
      desc: "From idea to launch — we help you deliver fast and effectively.",
    },
    {
      icon: <Workflow className="h-8 w-8 text-blue-600" />,
      title: "Workflow Optimization",
      desc: "Improve your process with automation and modern tools.",
    },
  ];

  return (
    <section className="w-full py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg shadow-md bg-gray-50 flex flex-col items-center text-center gap-3"
            >
              {item.icon}
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
