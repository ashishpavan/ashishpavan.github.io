const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://ashishpavan.github.io',
  title: 'PA.',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'Pavan Agarwal',
  role: 'Software Engineer @ Microsoft',
  description:
    'Software and data engineer who builds analytics platforms, data pipelines and AI-powered reporting. Experienced across Azure, AWS, Snowflake and Databricks.',
  resume: 'https://drive.google.com/file/d/1-GsQiisXWJQ4frQ9cDC8kRJil3AFDvos/view?usp=sharing',
  social: {
    linkedin: 'https://www.linkedin.com/in/pavan-agarwal-0364a5144/',
    github: 'https://github.com/ashishpavan',
  },
}


const education = [
  {
    name: 'University of Wisconsin Madison',
    description: 'Master of Science in Information Systems and Technology',
    stack: ['Aug 2023 - May 2025', 'GPA: 4.0/4.0'],
  },
  {
    name: 'Thadomal Shahani Engineering College, University of Mumbai',
    description: 'B.E. in Computer Engineering with Distinction',
    stack: ['Jul 2017 - Aug 2021', 'GPA: 3.8/4'],
  },
]


const experience = [
  {
    name: 'Microsoft | Software Engineer',
    description:
      'Building analytics and reporting for Agent 365 and the Microsoft Admin Center, processing terabytes of data with C# and TypeScript for dashboards used by senior leadership and featured at Microsoft Ignite 2026. Enabled AI-assisted data analysis using agents and skills, adopted by 50+ users.',
    stack: ['Seattle, WA', 'Feb 2026 - Present'],
  },
  {
    name: 'Kwik Trip | Software Data Engineer (Intern to Full-time)',
    description:
      'Developed standardized ETL pipelines on a medallion architecture using Fivetran, dbt, Snowflake, Databricks, Airflow and Azure Functions, reducing ETL system costs by ~5% ($5K/month).',
    stack: ['La Crosse, WI', 'Mar 2025 - Feb 2026'],
  },
  {
    name: 'Tesla | Data Engineer Intern',
    description:
      'A Data Engineer/Analyst involved in automating manufacturing quality checks using Airflow, Spark and Visualizing data using Tableau',
    stack: ['Austin, TX', 'May 2024 - Dec 2024'],
  },
  {
    name: 'Quantiphi | Data Engineer (Intern to Full-time)',
    description:
      'A Data Engineer/Analyst involved in building multiple AWS data pipelines using Python, PySpark, SQL and AWS services like Redshift, Lambda, S3 and Glue. Started as a Framework Intern, building scalable applications and finding avenues for new business through system analysis, machine learning and data pre-processing.',
    stack: ['Mumbai, India', 'Jun 2021 - Aug 2023'],
  },
]

const projects = [
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: 'Flight Reservation System',
    description:
      'Built a modern web application to book real-time flight tickets using OLTP MYSQL backend database.',
    stack: ['PHP','JavaScript', 'HTML','CSS','MYSQL','Miro'],
    sourceCode: 'https://github.com/ashishpavan/Flight-Reservation-System'
  },
  {
    name: 'SVM-KNN implementation to recognize character',
    description:
      'A professional desktop application to predict hand written characters from the app using Machine learning models SVM, KNN',
    stack: ['Python', 'Machine Learning'],
    sourceCode: 'https://github.com/ashishpavan/Hand-written-character-Recognition-Not-using-CNN'
  },
  {
    name: 'Property Datamart',
    description:
      'Build a backend job for migrating raw data from On-premise to AWS Cloud using Python, Pyspark & SQL with 100% data integrity',
    stack: ['Pyspark','Python', 'AWS', 'SQL']
  },
  {
    name: 'Combined Loss Run API',
    description:
      'Developed an AWS cloud API that generates policy loss information using given input parameters',
    stack: ['AWS','Node.js','HTML', 'CSS', 'JavaScript', 'Docker' ]
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  'Python',
  'Machine Learning',
  'Scikit-Learn',
  'Airflow',
  'PySpark',
  'Data Analysis',
  'AWS Cloud Certified',
  'Tableau Certified',
  'Insurance Domain Certified',
  'SQL',
  'Data Visualization',
  'HTML',
  'CSS',
  'JavaScript',
  'Docker',
  'Containerized Applications',
  'C#',
  'TypeScript',
  'Java',
  'R',
  'Snowflake',
  'Databricks',
  'dbt',
  'Kafka',
  'KQL',
  'AWS',
  'Azure',
  'Kubernetes',
  'Terraform',
  'CI/CD',
  'Power BI',
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'agrawalpavan755@gmail.com',
}

export { header, about, projects, skills, contact, education, experience }
