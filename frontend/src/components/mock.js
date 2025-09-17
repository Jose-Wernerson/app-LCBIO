// Mock data for LCBio landing page
export const mockData = {
  company: {
    name: "LCBio",
    fullName: "LCBio - Serviços Ambientais",
    founded: 2021,
    mission: "Simplificar processos, reduzir riscos e gerar valor com responsabilidade ambiental",
    logo: "https://customer-assets.emergentagent.com/job_verde-experts/artifacts/dr27dgoq_image.png"
  },
  founder: {
    name: "Lucas Caldano",
    title: "Consultor Ambiental",
    degree: "Biólogo com mestrado em Genética e Biologia Molecular pela UFSCar",
    experience: "16 anos de experiência em consultoria ambiental",
    specialties: "Especialista em ictiofauna, mastofauna e herpetofauna",
    email: "lucascaldano@gmail.com",
    phone: "(16) 99174-6495"
  },
  services: [
    {
      id: 1,
      title: "Licenciamento Ambiental",
      description: "Suporte completo em todo o processo de licenciamento ambiental",
      icon: "FileCheck"
    },
    {
      id: 2,
      title: "PGRS - Plano de Gerenciamento de Resíduos Sólidos",
      description: "Criação e implementação de planos para manejo adequado de resíduos",
      icon: "Recycle"
    },
    {
      id: 3,
      title: "Renovação de Licenças",
      description: "Gestão proativa de renovações para evitar penalidades",
      icon: "RefreshCw"
    },
    {
      id: 4,
      title: "Diagnóstico do Meio Biótico",
      description: "Análises técnicas abrangentes de fauna, flora e ecossistemas",
      icon: "TreePine"
    },
    {
      id: 5,
      title: "Estudos Ambientais",
      description: "Elaboração de EIA/RIMA, RCA/PCA e demais estudos técnicos",
      icon: "BookOpen"
    }
  ],
  clients: [
    "OB Portus Solutions",
    "Alcolina Química e Derivados",
    "NN Mineração",
    "Borsari Engenharia",
    "Angelo Reflorestamento",
    "Palmeiras Imperiais",
    "MAPE Mineração",
    "Esteio Consultoria"
  ],
  images: {
    hero: "https://images.unsplash.com/photo-1719825523711-eda3221c111c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwzfHxlbnZpcm9ubWVudGFsJTIwY29uc3VsdGluZ3xlbnwwfHx8fDE3NTgwNzIyOTl8MA&ixlib=rb-4.1.0&q=85",
    about: "https://images.unsplash.com/photo-1734118069197-90090fbaca55?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHx3aWxkbGlmZSUyMGJpb2xvZ3l8ZW58MHx8fHwxNzU4MDcyMzEyfDA&ixlib=rb-4.1.0&q=85",
    services: "https://images.unsplash.com/photo-1641243512471-3ea3c77a9f5c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MHx8fHwxNzU4MDcyMzA2fDA&ixlib=rb-4.1.0&q=85",
    clients: "https://images.unsplash.com/photo-1657765892483-b3548a573cbd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MHx8fHwxNzU4MDcyMzA2fDA&ixlib=rb-4.1.0&q=85"
  },
  contact: {
    email: "lucascaldano@gmail.com",
    phone: "(16) 99174-6495",
    address: "São Paulo, Brasil"
  }
};

// Mock form submission function
export const mockSubmitContact = async (formData) => {
  console.log("Mock: Submitting contact form", formData);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Mensagem enviada com sucesso!" });
    }, 1000);
  });
};