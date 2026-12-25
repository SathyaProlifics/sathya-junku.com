// All editable content lives here. Add a block to "projects" to show new work.
window.SITE = {
  projects: [
    {
      title: "AI Digital Twin",
      description: "A chat assistant that answers questions about my career, records follow-up requests and flags questions it can't answer.",
      tags: ["Python", "OpenAI", "Gradio", "Tool calling"],
      link: "MyAIAvatar/" // page or URL to open from the menu and the "View" link
    },
    {
      title: "Agentic AI Lab",
      description: "Hands-on coursework building agents with OpenAI Agents SDK, CrewAI, LangGraph and MCP.",
      tags: ["Agents", "CrewAI", "LangGraph", "MCP"],
      link: ""
    },
    {
      title: "Kubernetes & Cloud Lab",
      description: "Practice environment for Kubernetes on AWS EKS: Helm, Terraform, Argo CD, autoscaling and monitoring.",
      tags: ["Kubernetes", "AWS EKS", "Terraform", "Argo CD"],
      link: ""
    }
  ],

  skills: [
    { group: "AI & LLMs", items: ["LLM integration", "Multi-agent systems", "RAG", "Vector databases", "Prompt engineering", "AWS Bedrock"] },
    { group: "Cloud & DevOps", items: ["AWS", "Lambda", "CloudFormation", "Kubernetes / ROSA", "PCF", "CodePipeline"] },
    { group: "Development", items: ["Java", "Spring Boot", "Python", "Microservices", "REST APIs"] },
    { group: "Enterprise Content", items: ["IBM FileNet", "Case Manager", "IBM BAW", "Content Navigator"] }
  ],

  about: [
    "I'm Sathyanarayana Junku, an IT consultant and data scientist based in Dallas-Fort Worth. I've worked in enterprise software since 2009, from content management and workflow automation to cloud architecture and AI.",
    "I'm originally from Hyderabad, India, and moved to the USA in 2017. Right now I'm exploring agentic AI and multi-cloud."
  ],

  experience: [
    { when: "2018 - Present", what: "Capgemini", role: "Manager, then Senior Manager" },
    { when: "2014 - 2018", what: "Prolifics", role: "Senior Software Engineer to ECM Consultant" },
    { when: "2013 - 2014", what: "HCL Technologies", role: "Lead Engineer" },
    { when: "2009 - 2012", what: "Nihar Info Global, GAVS", role: "Software Engineer, FileNet Developer" }
  ],

  // Leave a value empty to hide that button.
  contact: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/sathyabhpl" },
    { label: "GitHub", url: "https://github.com/SathyaProlifics" },
    { label: "Email", url: "" } // e.g. "mailto:hello@sathya-junku.com"
  ]
};
