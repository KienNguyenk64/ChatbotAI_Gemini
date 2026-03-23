import { motion } from 'framer-motion';

const Services = () => {
  const servicesList = [
    {
      title: "Conversational AI",
      description: "Engage your customers with intelligent, context-aware chatbots that provide human-like interactions 24/7.",
      icon: "forum",
      features: ["Natural Language Processing", "Context Retention", "Multi-language Support"]
    },
    {
      title: "Data Analysis",
      description: "Turn raw data into actionable insights using our advanced machine learning algorithms.",
      icon: "analytics",
      features: ["Predictive Modeling", "Anomaly Detection", "Automated Reporting"]
    },
    {
      title: "Process Automation",
      description: "Streamline your workflows and eliminate repetitive tasks with smart AI-driven automation.",
      icon: "model_training",
      features: ["Workflow Optimization", "Smart Routing", "Integration APIs"]
    },
    {
      title: "Content Generation",
      description: "Create high-quality copy, detailed reports, and creative assets instantly with generative AI.",
      icon: "edit_document",
      features: ["Copywriting", "Document Summarization", "Creative Concepting"]
    }
  ];

  return (
    <div className="services-page">
      <div className="page-header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our <span className="text-gradient">Services</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Transforming businesses through comprehensive AI solutions.
        </motion.p>
      </div>

      <div className="services-grid">
        {servicesList.map((service, index) => (
          <motion.div
            key={index}
            className="service-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="service-icon-wrapper">
              <span className="material-symbols-rounded">{service.icon}</span>
            </div>
            <h2>{service.title}</h2>
            <p className="service-desc">{service.description}</p>
            
            <ul className="service-features">
              {service.features.map((feature, fIdx) => (
                <li key={fIdx}>
                  <span className="material-symbols-rounded text-accent">check_circle</span>
                  {feature}
                </li>
              ))}
            </ul>
            
            <button className="btn btn-outline-primary mt-auto">Learn More</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
