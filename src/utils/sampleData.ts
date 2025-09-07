import { faker } from '@faker-js/faker';
import { Resume, PersonalDetails, Education, Experience, Skill } from '../types';

const generatePersonalDetails = (jobTitle: string): PersonalDetails => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    fullName: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName }),
    phone: faker.phone.number(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode(),
    website: `https://${firstName.toLowerCase()}${lastName.toLowerCase()}.dev`,
    linkedin: `https://linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
    github: `https://github.com/${firstName.toLowerCase()}${lastName.toLowerCase()}`,
    summary: `Results-driven ${jobTitle} with ${faker.number.int({ min: 3, max: 10 })} years of experience. ${faker.lorem.paragraph({ min: 2, max: 4 })}`,
  };
};

const generateEducation = (): Education[] => Array.from({ length: faker.number.int({ min: 1, max: 2 }) }, () => {
    const startYear = faker.date.past({ years: 10 }).getFullYear();
    return {
      id: faker.string.uuid(),
      institution: faker.company.name() + ' University',
      degree: faker.helpers.arrayElement(['Bachelor of Science', 'Master of Science', 'Bachelor of Arts']),
      field: faker.helpers.arrayElement(['Computer Science', 'Product Design', 'Business Administration', 'Marketing', 'Data Science', 'Finance']),
      startDate: `${startYear}-09-01`,
      endDate: `${startYear + 4}-05-30`,
      gpa: faker.number.float({ min: 3.2, max: 4.0, fractionDigits: 1 }).toFixed(1),
      description: `Relevant coursework: ${faker.lorem.words(5)}.`,
    };
});

// --- ROLE-SPECIFIC GENERATORS ---

export const generateSoftwareDeveloperResume = (userId: string): Resume => {
  const experience: Experience[] = Array.from({ length: 3 }, (_, i) => ({
    id: faker.string.uuid(),
    company: faker.company.name(),
    position: i === 0 ? 'Senior Software Engineer' : 'Software Engineer',
    location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
    startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
    endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
    current: i === 0,
    description: `- Developed and maintained web applications using React, Node.js, and TypeScript.\n- Collaborated with cross-functional teams to define, design, and ship new features.\n- Improved application performance by 20% through code optimization and refactoring.`
  }));

  const skills: Skill[] = [
    { id: faker.string.uuid(), name: 'JavaScript', level: 'Expert', category: 'Programming Languages' },
    { id: faker.string.uuid(), name: 'TypeScript', level: 'Expert', category: 'Programming Languages' },
    { id: faker.string.uuid(), name: 'React', level: 'Expert', category: 'Frontend' },
    { id: faker.string.uuid(), name: 'Node.js', level: 'Advanced', category: 'Backend' },
    { id: faker.string.uuid(), name: 'PostgreSQL', level: 'Advanced', category: 'Database' },
    { id: faker.string.uuid(), name: 'AWS', level: 'Intermediate', category: 'Cloud & DevOps' },
  ];

  return {
    id: `resume-${Date.now()}`,
    userId,
    title: `Software Developer Resume`,
    personalDetails: generatePersonalDetails('Software Developer'),
    education: generateEducation(),
    experience,
    skills,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    template: 'tech',
    isPublic: true,
  };
};

export const generateProductManagerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 3 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: i === 0 ? 'Senior Product Manager' : 'Product Manager',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Led the product lifecycle from concept to launch, resulting in a 15% increase in user engagement.\n- Defined product roadmap and strategy based on market research and user feedback.\n- Worked closely with engineering, design, and marketing teams to ensure successful product delivery.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Product Strategy', level: 'Expert', category: 'Product Management' },
        { id: faker.string.uuid(), name: 'Agile Methodologies', level: 'Expert', category: 'Methodologies' },
        { id: faker.string.uuid(), name: 'Market Research', level: 'Advanced', category: 'Analysis' },
        { id: faker.string.uuid(), name: 'Jira', level: 'Expert', category: 'Tools' },
        { id: faker.string.uuid(), name: 'SQL', level: 'Intermediate', category: 'Technical' },
        { id: faker.string.uuid(), name: 'Stakeholder Management', level: 'Expert', category: 'Soft Skills' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Product Manager Resume`,
        personalDetails: generatePersonalDetails('Product Manager'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'classic',
        isPublic: true,
    };
};

export const generateUIDesignerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: i === 0 ? 'Lead UI/UX Designer' : 'UI/UX Designer',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Designed user-centric interfaces for web and mobile applications, improving user satisfaction by 25%.\n- Created wireframes, prototypes, and high-fidelity mockups using Figma and Sketch.\n- Conducted user research and usability testing to inform design decisions.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Figma', level: 'Expert', category: 'Design Tools' },
        { id: faker.string.uuid(), name: 'Adobe XD', level: 'Advanced', category: 'Design Tools' },
        { id: faker.string.uuid(), name: 'User Research', level: 'Advanced', category: 'UX Process' },
        { id: faker.string.uuid(), name: 'Prototyping', level: 'Expert', category: 'UX Process' },
        { id: faker.string.uuid(), name: 'HTML/CSS', level: 'Intermediate', category: 'Technical' },
        { id: faker.string.uuid(), name: 'Design Systems', level: 'Advanced', category: 'Design' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `UI/UX Designer Resume`,
        personalDetails: generatePersonalDetails('UI/UX Designer'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'creative',
        isPublic: true,
    };
};

export const generateDataScientistResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: i === 0 ? 'Senior Data Scientist' : 'Data Scientist',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Developed machine learning models to predict customer churn, reducing it by 18%.\n- Built data pipelines using Python and Airflow for ETL processes.\n- Communicated complex findings to stakeholders through visualizations in Tableau.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Python', level: 'Expert', category: 'Programming' },
        { id: faker.string.uuid(), name: 'SQL', level: 'Expert', category: 'Database' },
        { id: faker.string.uuid(), name: 'Machine Learning', level: 'Advanced', category: 'Data Science' },
        { id: faker.string.uuid(), name: 'TensorFlow', level: 'Advanced', category: 'Frameworks' },
        { id: faker.string.uuid(), name: 'Tableau', level: 'Intermediate', category: 'Visualization' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Data Scientist Resume`,
        personalDetails: generatePersonalDetails('Data Scientist'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'tech',
        isPublic: true,
    };
};

export const generateMarketingManagerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: i === 0 ? 'Marketing Director' : 'Marketing Manager',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 3 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 3 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Managed a $2M annual marketing budget, achieving a 35% increase in qualified leads.\n- Led SEO, SEM, and content marketing strategies across multiple channels.\n- Grew social media following by 150% through targeted campaigns.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Digital Marketing', level: 'Expert', category: 'Marketing' },
        { id: faker.string.uuid(), name: 'SEO/SEM', level: 'Expert', category: 'Marketing' },
        { id: faker.string.uuid(), name: 'Content Strategy', level: 'Advanced', category: 'Marketing' },
        { id: faker.string.uuid(), name: 'Google Analytics', level: 'Expert', category: 'Tools' },
        { id: faker.string.uuid(), name: 'HubSpot', level: 'Advanced', category: 'Tools' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Marketing Manager Resume`,
        personalDetails: generatePersonalDetails('Marketing Manager'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'modern',
        isPublic: true,
    };
};

export const generateProjectManagerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 3 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: 'Project Manager',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Managed project lifecycle for 5+ software projects, delivering on time and 10% under budget.\n- Facilitated daily stand-ups, sprint planning, and retrospectives.\n- Coordinated with stakeholders to define project scope and deliverables.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Agile & Scrum', level: 'Expert', category: 'Methodologies' },
        { id: faker.string.uuid(), name: 'Risk Management', level: 'Advanced', category: 'Project Management' },
        { id: faker.string.uuid(), name: 'Budgeting', level: 'Advanced', category: 'Project Management' },
        { id: faker.string.uuid(), name: 'Jira & Confluence', level: 'Expert', category: 'Tools' },
        { id: faker.string.uuid(), name: 'Stakeholder Communication', level: 'Expert', category: 'Soft Skills' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Project Manager Resume`,
        personalDetails: generatePersonalDetails('Project Manager'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'corporate',
        isPublic: true,
    };
};

export const generateGraphicDesignerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: 'Graphic Designer',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 2 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 2 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Created compelling visual assets for digital and print campaigns.\n- Developed brand identity guidelines for 3 major clients.\n- Collaborated with marketing teams to produce engaging social media content.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Adobe Photoshop', level: 'Expert', category: 'Software' },
        { id: faker.string.uuid(), name: 'Adobe Illustrator', level: 'Expert', category: 'Software' },
        { id: faker.string.uuid(), name: 'Branding', level: 'Advanced', category: 'Design' },
        { id: faker.string.uuid(), name: 'Typography', level: 'Advanced', category: 'Design' },
        { id: faker.string.uuid(), name: 'After Effects', level: 'Intermediate', category: 'Software' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Graphic Designer Resume`,
        personalDetails: generatePersonalDetails('Graphic Designer'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'elegant',
        isPublic: true,
    };
};

export const generateAccountantResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: 'Accountant',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 3 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 3 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Managed financial records and prepared monthly and quarterly financial reports.\n- Reconciled bank statements and processed accounts payable/receivable.\n- Assisted with tax preparation and ensured compliance with regulations.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'GAAP', level: 'Expert', category: 'Accounting Principles' },
        { id: faker.string.uuid(), name: 'Financial Reporting', level: 'Expert', category: 'Skills' },
        { id: faker.string.uuid(), name: 'QuickBooks', level: 'Expert', category: 'Software' },
        { id: faker.string.uuid(), name: 'Microsoft Excel', level: 'Expert', category: 'Software' },
        { id: faker.string.uuid(), name: 'Tax Preparation', level: 'Advanced', category: 'Skills' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `Accountant Resume`,
        personalDetails: generatePersonalDetails('Accountant'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'corporate',
        isPublic: true,
    };
};

export const generateHRManagerResume = (userId: string): Resume => {
    const experience: Experience[] = Array.from({ length: 2 }, (_, i) => ({
        id: faker.string.uuid(),
        company: faker.company.name(),
        position: 'Human Resources Manager',
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        startDate: faker.date.past({ years: (i + 1) * 4 }).toISOString().split('T')[0],
        endDate: i === 0 ? '' : faker.date.past({ years: i * 4 }).toISOString().split('T')[0],
        current: i === 0,
        description: `- Oversaw the full recruitment lifecycle, reducing time-to-hire by 30%.\n- Developed and implemented employee onboarding and training programs.\n- Managed employee relations, benefits administration, and compliance.`
    }));

    const skills: Skill[] = [
        { id: faker.string.uuid(), name: 'Recruitment', level: 'Expert', category: 'HR Skills' },
        { id: faker.string.uuid(), name: 'Employee Relations', level: 'Expert', category: 'HR Skills' },
        { id: faker.string.uuid(), name: 'HRIS', level: 'Advanced', category: 'Software' },
        { id: faker.string.uuid(), name: 'Labor Law Compliance', level: 'Advanced', category: 'Knowledge' },
        { id: faker.string.uuid(), name: 'Performance Management', level: 'Advanced', category: 'HR Skills' },
    ];

    return {
        id: `resume-${Date.now()}`,
        userId,
        title: `HR Manager Resume`,
        personalDetails: generatePersonalDetails('HR Manager'),
        education: generateEducation(),
        experience,
        skills,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        template: 'classic',
        isPublic: true,
    };
};
