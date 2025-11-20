-- Enhanced Sample Data for Decode Platform with Comprehensive Courses
-- Run this AFTER running supabase-schema.sql

-- Insert Comprehensive Course Catalog

-- Full Stack Development Courses
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Complete Full Stack Web Development Bootcamp', 'Master HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, and deploy full-stack applications. Build 10+ real-world projects.', 'Beginner', 16, 1200, 4.9, 3250),
('MERN Stack Development Masterclass', 'Deep dive into MongoDB, Express.js, React, and Node.js. Build scalable full-stack applications with authentication, payments, and real-time features.', 'Intermediate', 14, 1000, 4.8, 2100),
('Advanced React & Next.js Development', 'Master React 18, Next.js 14, Server Components, TypeScript, and modern state management. Build production-ready applications.', 'Advanced', 12, 1100, 4.9, 1850),
('Node.js Backend Development Complete', 'Build RESTful APIs, GraphQL servers, microservices, and real-time applications with Node.js, Express, and PostgreSQL.', 'Intermediate', 10, 900, 4.7, 1650),
('Vue.js & Nuxt.js Complete Guide', 'Master Vue 3 Composition API, Nuxt 3, Pinia state management, and build modern SPAs and SSR applications.', 'Intermediate', 10, 850, 4.6, 980),
('Angular Complete Course', 'Learn Angular 17, TypeScript, RxJS, NgRx, and build enterprise-level applications with best practices.', 'Intermediate', 12, 900, 4.7, 1200),
('Django Full Stack Development', 'Build full-stack web applications with Python Django, Django REST Framework, PostgreSQL, and deploy to production.', 'Intermediate', 12, 950, 4.8, 1450),
('Ruby on Rails Web Development', 'Master Ruby on Rails framework, build MVPs quickly, implement authentication, payments, and deploy to Heroku.', 'Intermediate', 10, 800, 4.5, 720),
('GraphQL API Development', 'Build modern GraphQL APIs with Apollo Server, implement subscriptions, authentication, and integrate with React/Vue.', 'Advanced', 8, 850, 4.7, 890),
('Microservices Architecture with Docker & Kubernetes', 'Design and deploy microservices using Docker, Kubernetes, service mesh, and implement CI/CD pipelines.', 'Advanced', 14, 1200, 4.8, 1100);

-- AI & Machine Learning Courses
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Machine Learning A-Z: Complete ML Bootcamp', 'Master supervised & unsupervised learning, regression, classification, clustering, and neural networks with Python.', 'Beginner', 14, 1100, 4.9, 4200),
('Deep Learning & Neural Networks with TensorFlow', 'Build CNNs, RNNs, GANs, and transformers. Master TensorFlow, Keras, and deploy ML models to production.', 'Advanced', 16, 1300, 4.9, 2800),
('Natural Language Processing (NLP) Masterclass', 'Master NLP with transformers, BERT, GPT, sentiment analysis, chatbots, and text generation using Python.', 'Advanced', 12, 1200, 4.8, 1950),
('Computer Vision with OpenCV & Deep Learning', 'Build image classification, object detection, face recognition, and video analysis applications using OpenCV and PyTorch.', 'Intermediate', 12, 1000, 4.7, 1650),
('Data Science Complete Bootcamp', 'Master Python, Pandas, NumPy, Matplotlib, Seaborn, SQL, and build end-to-end data science projects.', 'Beginner', 14, 1000, 4.8, 3500),
('MLOps: Machine Learning Operations', 'Deploy, monitor, and maintain ML models in production. Master MLflow, Kubeflow, and ML pipelines.', 'Advanced', 10, 1100, 4.7, 980),
('Generative AI & Large Language Models', 'Master GPT, DALL-E, Stable Diffusion, prompt engineering, fine-tuning LLMs, and build AI applications.', 'Advanced', 12, 1400, 4.9, 2200),
('Reinforcement Learning Complete Course', 'Master Q-Learning, Deep Q-Networks, Policy Gradients, and build AI agents for games and robotics.', 'Advanced', 14, 1300, 4.6, 850),
('AI for Business: Practical Applications', 'Learn how to apply AI/ML to solve real business problems, build ROI models, and lead AI transformation.', 'Beginner', 8, 700, 4.5, 1200),
('PyTorch for Deep Learning', 'Master PyTorch framework, build custom neural networks, implement research papers, and deploy models.', 'Intermediate', 12, 1000, 4.8, 1750);

-- Cloud & DevOps Courses
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('AWS Certified Solutions Architect Complete', 'Master AWS services, design scalable architectures, and prepare for AWS Solutions Architect certification.', 'Intermediate', 12, 1100, 4.9, 3800),
('Azure Cloud Engineer Complete Course', 'Learn Microsoft Azure, deploy applications, manage resources, and prepare for Azure certifications.', 'Intermediate', 12, 1000, 4.7, 2100),
('Google Cloud Platform (GCP) Masterclass', 'Master GCP services, deploy applications, implement CI/CD, and prepare for GCP certifications.', 'Intermediate', 10, 950, 4.6, 1450),
('DevOps Engineering Complete Bootcamp', 'Master Git, Docker, Kubernetes, Jenkins, Terraform, Ansible, and implement complete CI/CD pipelines.', 'Intermediate', 14, 1200, 4.9, 2850),
('Docker & Kubernetes Complete Guide', 'Master containerization with Docker, orchestration with Kubernetes, and deploy microservices at scale.', 'Intermediate', 10, 900, 4.8, 2200),
('Terraform Infrastructure as Code', 'Master Terraform, automate infrastructure provisioning on AWS/Azure/GCP, and implement GitOps workflows.', 'Advanced', 8, 850, 4.7, 1100),
('CI/CD with Jenkins, GitLab & GitHub Actions', 'Build automated CI/CD pipelines, implement testing, security scanning, and deployment automation.', 'Intermediate', 8, 800, 4.6, 1350),
('Site Reliability Engineering (SRE) Fundamentals', 'Learn SRE principles, monitoring, alerting, incident management, and build reliable distributed systems.', 'Advanced', 10, 1000, 4.7, 890),
('Serverless Architecture with AWS Lambda', 'Build serverless applications with AWS Lambda, API Gateway, DynamoDB, and implement event-driven architectures.', 'Intermediate', 8, 850, 4.6, 1200),
('Cloud Security & Compliance', 'Master cloud security best practices, implement IAM, encryption, compliance, and secure cloud architectures.', 'Advanced', 10, 1100, 4.8, 950);

-- UI/UX Design Courses
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Complete UI/UX Design Bootcamp', 'Master Figma, user research, wireframing, prototyping, and design systems. Build a professional portfolio.', 'Beginner', 12, 900, 4.8, 2800),
('Advanced Figma for UI/UX Designers', 'Master advanced Figma features, auto-layout, components, variants, and collaborative design workflows.', 'Intermediate', 8, 750, 4.7, 1650),
('User Experience (UX) Research & Testing', 'Learn user research methods, usability testing, A/B testing, and data-driven design decisions.', 'Intermediate', 10, 800, 4.6, 1200),
('Mobile App Design with Figma', 'Design beautiful iOS and Android apps, master mobile design patterns, and create interactive prototypes.', 'Intermediate', 10, 850, 4.7, 1450),
('Design Systems & Component Libraries', 'Build scalable design systems, create component libraries, and maintain design consistency across products.', 'Advanced', 8, 900, 4.8, 890),
('Web Animation & Micro-interactions', 'Master CSS animations, JavaScript animations, GSAP, Framer Motion, and create delightful user experiences.', 'Intermediate', 8, 750, 4.6, 980),
('Accessibility in Design (A11y)', 'Learn WCAG guidelines, design for accessibility, and create inclusive digital experiences for all users.', 'Intermediate', 6, 650, 4.7, 750),
('Product Design: From Idea to Launch', 'Learn product thinking, design sprints, MVP development, and take products from concept to market.', 'Advanced', 12, 1000, 4.8, 1100),
('Branding & Visual Identity Design', 'Create brand identities, logos, color systems, typography, and build comprehensive brand guidelines.', 'Intermediate', 10, 800, 4.5, 890),
('Prototyping with Framer', 'Build high-fidelity interactive prototypes with Framer, implement animations, and create production-ready designs.', 'Advanced', 8, 850, 4.7, 720);

-- Python & Data Engineering
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Python Programming Complete Bootcamp', 'Master Python from basics to advanced, OOP, decorators, generators, and build real-world applications.', 'Beginner', 12, 900, 4.9, 4500),
('Advanced Python: Design Patterns & Best Practices', 'Master design patterns, SOLID principles, testing, debugging, and write production-quality Python code.', 'Advanced', 10, 950, 4.7, 1200),
('Data Engineering with Python & SQL', 'Build data pipelines, ETL processes, work with databases, and master data warehousing concepts.', 'Intermediate', 12, 1000, 4.8, 1850),
('Apache Spark & Big Data Processing', 'Master Apache Spark, PySpark, process big data, and build scalable data processing pipelines.', 'Advanced', 12, 1100, 4.7, 980),
('Python for Automation & Scripting', 'Automate tasks, web scraping, file processing, API integration, and build productivity tools with Python.', 'Intermediate', 8, 750, 4.6, 1450),
('FastAPI Modern Python Web Development', 'Build high-performance APIs with FastAPI, async programming, and deploy scalable Python applications.', 'Intermediate', 10, 850, 4.8, 1320),
('Python Testing: Unit, Integration & E2E', 'Master pytest, unittest, mocking, test-driven development, and build reliable Python applications.', 'Intermediate', 8, 700, 4.6, 890),
('Data Visualization with Python', 'Master Matplotlib, Seaborn, Plotly, create interactive dashboards, and tell stories with data.', 'Beginner', 8, 650, 4.7, 1650),
('Web Scraping & Data Mining with Python', 'Master BeautifulSoup, Scrapy, Selenium, extract data from websites, and build web scraping projects.', 'Intermediate', 8, 750, 4.5, 1100),
('Python for Finance & Algorithmic Trading', 'Build trading algorithms, analyze financial data, backtest strategies, and automate trading with Python.', 'Advanced', 12, 1100, 4.7, 850);

-- Mobile Development
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('React Native Complete Mobile Development', 'Build iOS and Android apps with React Native, implement navigation, state management, and deploy to stores.', 'Intermediate', 12, 1000, 4.8, 2100),
('Flutter & Dart Complete Course', 'Master Flutter framework, build beautiful cross-platform apps, and deploy to iOS, Android, and web.', 'Intermediate', 12, 950, 4.9, 2450),
('iOS Development with Swift & SwiftUI', 'Build native iOS apps with Swift, SwiftUI, Core Data, and publish to the App Store.', 'Intermediate', 14, 1100, 4.7, 1350),
('Android Development with Kotlin', 'Master Kotlin, Jetpack Compose, MVVM architecture, and build modern Android applications.', 'Intermediate', 14, 1050, 4.8, 1650),
('Mobile App Design & Development', 'Learn mobile UX/UI design, build apps with React Native, and launch on both platforms.', 'Beginner', 14, 1000, 4.6, 1200);

-- Cybersecurity
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Ethical Hacking & Penetration Testing', 'Learn ethical hacking, penetration testing, vulnerability assessment, and prepare for CEH certification.', 'Advanced', 14, 1200, 4.8, 1450),
('Cybersecurity Fundamentals', 'Master security principles, network security, cryptography, and build a strong foundation in cybersecurity.', 'Beginner', 10, 850, 4.7, 1850),
('Web Application Security', 'Learn OWASP Top 10, secure coding practices, and protect web applications from common vulnerabilities.', 'Intermediate', 10, 900, 4.6, 1100),
('Network Security & Firewall Management', 'Master network security, configure firewalls, implement VPNs, and secure network infrastructure.', 'Intermediate', 10, 850, 4.5, 890),
('Cloud Security Architecture', 'Design secure cloud architectures, implement zero-trust security, and protect cloud-native applications.', 'Advanced', 12, 1100, 4.7, 750);

-- Blockchain & Web3
INSERT INTO courses (title, description, difficulty, duration_weeks, points_reward, rating, total_students) VALUES
('Blockchain Development Complete Course', 'Master blockchain fundamentals, smart contracts, Solidity, and build decentralized applications (dApps).', 'Advanced', 14, 1300, 4.7, 980),
('Ethereum & Smart Contract Development', 'Build smart contracts with Solidity, deploy on Ethereum, and create DeFi applications.', 'Advanced', 12, 1200, 4.6, 850),
('Web3 Development with React', 'Build Web3 applications, integrate with MetaMask, interact with smart contracts, and create NFT marketplaces.', 'Advanced', 10, 1100, 4.7, 720);

-- Insert Sample Course Modules for Popular Courses
INSERT INTO course_modules (course_id, title, content, order_index) 
SELECT 
  id,
  'Introduction to Full Stack Development',
  'Overview of full stack development, setting up development environment, and understanding the MERN stack.',
  1
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'HTML5 & CSS3 Fundamentals',
  'Master HTML5 semantic elements, CSS3 styling, Flexbox, Grid, and responsive design principles.',
  2
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'JavaScript ES6+ Essentials',
  'Learn modern JavaScript, arrow functions, destructuring, promises, async/await, and modules.',
  3
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'React Fundamentals & Hooks',
  'Master React components, state management, hooks, context API, and build interactive UIs.',
  4
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'Node.js & Express Backend',
  'Build RESTful APIs with Node.js and Express, implement middleware, and handle authentication.',
  5
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'MongoDB & Database Design',
  'Master MongoDB, design schemas, implement CRUD operations, and optimize database queries.',
  6
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'Full Stack Project: E-Commerce Platform',
  'Build a complete e-commerce platform with authentication, payments, and admin dashboard.',
  7
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

INSERT INTO course_modules (course_id, title, content, order_index)
SELECT 
  id,
  'Deployment & DevOps',
  'Deploy applications to AWS, implement CI/CD, and manage production environments.',
  8
FROM courses WHERE title = 'Complete Full Stack Web Development Bootcamp';

-- Insert Enhanced Rewards
INSERT INTO rewards_catalog (name, description, points_cost, stock_quantity, category, available) VALUES
('Decode Premium T-Shirt', 'Premium quality cotton t-shirt with exclusive Decode logo design', 500, 100, 'Apparel', true),
('Decode Hoodie', 'Comfortable hoodie perfect for coding sessions', 1200, 50, 'Apparel', true),
('Insulated Water Bottle', 'Stainless steel water bottle to keep you hydrated while learning', 300, 150, 'Accessories', true),
('Tech Sticker Pack', 'Set of 15 premium tech-themed vinyl stickers', 100, 300, 'Accessories', true),
('$10 Amazon Gift Card', 'Digital gift card delivered instantly via email', 1000, 50, 'Gift Cards', true),
('$25 Amazon Gift Card', 'Digital gift card delivered instantly via email', 2500, 30, 'Gift Cards', true),
('$50 Amazon Gift Card', 'Digital gift card delivered instantly via email', 5000, 20, 'Gift Cards', true),
('$100 Amazon Gift Card', 'Digital gift card delivered instantly via email', 10000, 10, 'Gift Cards', true),
('Laptop Sticker Set', 'Premium vinyl stickers for your laptop', 150, 200, 'Accessories', true),
('Decode Coffee Mug', 'Ceramic mug with motivational tech quotes', 400, 100, 'Accessories', true),
('Wireless Mouse', 'Ergonomic wireless mouse for productivity', 1500, 40, 'Tech', true),
('Mechanical Keyboard', 'RGB mechanical keyboard for developers', 3500, 20, 'Tech', true),
('Notebook Set', 'Set of 3 premium notebooks for note-taking', 350, 120, 'Stationery', true),
('Decode Backpack', 'Durable backpack with laptop compartment', 2000, 30, 'Accessories', true),
('Bluetooth Headphones', 'Wireless headphones for focused learning', 2500, 25, 'Tech', true),
('Portable SSD 500GB', 'Fast external SSD for your projects', 4000, 15, 'Tech', true),
('Webcam HD', 'HD webcam for video calls and streaming', 3000, 20, 'Tech', true),
('Desk Lamp LED', 'Adjustable LED desk lamp', 1800, 35, 'Accessories', true),
('Phone Stand', 'Adjustable phone stand for desk', 600, 80, 'Accessories', true),
('Cable Organizer Set', 'Keep your cables organized', 250, 150, 'Accessories', true);

-- Insert Comprehensive Achievements
INSERT INTO achievements (name, description, icon, points_value, criteria) VALUES
('First Steps', 'Complete your first course module', '🎯', 50, '{"type": "module_completion", "count": 1}'),
('Course Crusher', 'Complete your first full course', '🏆', 200, '{"type": "course_completion", "count": 1}'),
('Learning Streak', 'Log in for 7 consecutive days', '🔥', 100, '{"type": "login_streak", "days": 7}'),
('Point Collector', 'Earn 1000 total points', '💎', 150, '{"type": "total_points", "amount": 1000}'),
('Team Player', 'Join your first Decode Room project', '🤝', 100, '{"type": "project_join", "count": 1}'),
('Rising Star', 'Reach the top 100 on the leaderboard', '⭐', 300, '{"type": "leaderboard_rank", "rank": 100}'),
('Knowledge Seeker', 'Enroll in 5 different courses', '📚', 150, '{"type": "course_enrollment", "count": 5}'),
('Perfect Score', 'Score 100% on a course assessment', '💯', 250, '{"type": "perfect_score", "count": 1}'),
('Referral Master', 'Successfully refer 3 learners', '🎁', 500, '{"type": "successful_referrals", "count": 3}'),
('Challenge Winner', 'Win a marketplace challenge', '🥇', 400, '{"type": "challenge_win", "count": 1}'),
('Marathon Learner', 'Complete 10 courses', '🎓', 1000, '{"type": "course_completion", "count": 10}'),
('Early Bird', 'Complete a course module before 8 AM', '🌅', 75, '{"type": "early_completion", "time": "08:00"}'),
('Night Owl', 'Complete a course module after 10 PM', '🦉', 75, '{"type": "late_completion", "time": "22:00"}'),
('Speed Demon', 'Complete a course in half the estimated time', '⚡', 300, '{"type": "fast_completion", "multiplier": 0.5}'),
('Helping Hand', 'Help 10 fellow learners in forums', '🤲', 200, '{"type": "forum_help", "count": 10}'),
('Project Master', 'Complete 5 Decode Room projects', '🏗️', 800, '{"type": "project_completion", "count": 5}'),
('Skill Collector', 'Earn certificates in 5 different categories', '🎖️', 600, '{"type": "category_diversity", "count": 5}'),
('Consistency King', 'Maintain a 30-day learning streak', '👑', 500, '{"type": "login_streak", "days": 30}'),
('Point Millionaire', 'Earn 10,000 total points', '💰', 1000, '{"type": "total_points", "amount": 10000}'),
('Community Champion', 'Receive 50 upvotes on forum posts', '🌟', 400, '{"type": "forum_upvotes", "count": 50}');

-- Insert Sample Decode Projects
INSERT INTO decode_projects (title, description, difficulty, team_size, duration_weeks, required_roles, start_date, status) VALUES
('E-Commerce Platform with Microservices', 'Build a scalable e-commerce platform using microservices architecture, Docker, Kubernetes, and implement payment integration', 'Advanced', 6, 10, '["Frontend Developer", "Backend Developer", "DevOps Engineer", "UI/UX Designer", "QA Tester", "Project Manager"]', CURRENT_DATE + INTERVAL '7 days', 'open'),
('AI-Powered Social Media Dashboard', 'Create a social media analytics dashboard with AI-powered insights, real-time data processing, and predictive analytics', 'Advanced', 5, 8, '["Frontend Developer", "Backend Developer", "Data Scientist", "UI/UX Designer", "QA Tester"]', CURRENT_DATE + INTERVAL '14 days', 'open'),
('Mobile Fitness & Wellness App', 'Develop a comprehensive mobile app for tracking workouts, nutrition, mental health, with AI coaching', 'Intermediate', 5, 10, '["Mobile Developer", "Backend Developer", "UI/UX Designer", "ML Engineer", "QA Tester"]', CURRENT_DATE + INTERVAL '21 days', 'open'),
('Real-Time Collaboration Tool', 'Build a Slack/Teams alternative with real-time messaging, video calls, file sharing, and integrations', 'Advanced', 6, 12, '["Frontend Developer", "Backend Developer", "DevOps Engineer", "UI/UX Designer", "QA Tester"]', CURRENT_DATE + INTERVAL '10 days', 'open'),
('Blockchain-Based Supply Chain', 'Create a supply chain management system using blockchain for transparency and traceability', 'Advanced', 5, 12, '["Blockchain Developer", "Backend Developer", "Frontend Developer", "UI/UX Designer", "QA Tester"]', CURRENT_DATE + INTERVAL '30 days', 'open'),
('EdTech Learning Management System', 'Build a comprehensive LMS with video streaming, assessments, progress tracking, and gamification', 'Intermediate', 5, 10, '["Frontend Developer", "Backend Developer", "UI/UX Designer", "QA Tester", "Content Creator"]', CURRENT_DATE + INTERVAL '15 days', 'open'),
('FinTech Payment Gateway', 'Develop a secure payment gateway with multi-currency support, fraud detection, and compliance', 'Advanced', 6, 14, '["Backend Developer", "Security Engineer", "Frontend Developer", "DevOps Engineer", "QA Tester"]', CURRENT_DATE + INTERVAL '20 days', 'open'),
('IoT Smart Home Dashboard', 'Create a dashboard to control and monitor IoT devices with real-time data visualization', 'Intermediate', 4, 8, '["Frontend Developer", "Backend Developer", "IoT Engineer", "UI/UX Designer"]', CURRENT_DATE + INTERVAL '12 days', 'open');

-- Insert Sample Marketplace Challenges
INSERT INTO marketplace_challenges (company_name, title, description, requirements, difficulty, prize_amount, points_reward, duration_days, start_date, end_date, status, tags, max_participants) VALUES
('TechCorp', 'Build a Task Management API with GraphQL', 'Create a RESTful and GraphQL API for task management with authentication, real-time updates, and comprehensive documentation', 'Node.js or Python, GraphQL, Database of choice, API documentation, Unit tests', 'Intermediate', 750.00, 1500, 30, CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', 'active', ARRAY['Backend', 'API', 'GraphQL', 'Database'], 100),
('InnovateLabs', 'Design a Modern SaaS Landing Page', 'Design and develop a stunning landing page for a SaaS product with animations, responsive design, and conversion optimization', 'HTML, CSS, JavaScript, Responsive design, Animations, SEO optimization', 'Beginner', 500.00, 1000, 21, CURRENT_DATE, CURRENT_DATE + INTERVAL '21 days', 'active', ARRAY['Frontend', 'Design', 'UI/UX', 'Web'], 150),
('DataDrive', 'Interactive Data Visualization Dashboard', 'Create an interactive dashboard to visualize complex sales data with filters, drill-downs, and export functionality', 'React or Vue.js, D3.js or Chart.js, Sample data provided, Responsive design', 'Intermediate', 1000.00, 2000, 45, CURRENT_DATE, CURRENT_DATE + INTERVAL '45 days', 'active', ARRAY['Frontend', 'Data Viz', 'React', 'Analytics'], 75),
('SecureNet', 'Security Audit Tool for Web Applications', 'Build a tool to scan websites for common security vulnerabilities (OWASP Top 10) with detailed reporting', 'Python or JavaScript, Security knowledge, Comprehensive documentation, CLI interface', 'Advanced', 1500.00, 3000, 60, CURRENT_DATE, CURRENT_DATE + INTERVAL '60 days', 'active', ARRAY['Security', 'Python', 'Tools', 'DevOps'], 50),
('CloudScale', 'Serverless Image Processing Service', 'Build a serverless service to process, optimize, and transform images with various filters and formats', 'AWS Lambda or Azure Functions, Image processing libraries, API Gateway, S3/Blob storage', 'Intermediate', 800.00, 1600, 35, CURRENT_DATE, CURRENT_DATE + INTERVAL '35 days', 'active', ARRAY['Cloud', 'Serverless', 'AWS', 'Backend'], 80),
('AIVentures', 'Sentiment Analysis API', 'Create an API that analyzes sentiment from text using NLP and machine learning', 'Python, NLP libraries, ML model, REST API, Documentation', 'Advanced', 1200.00, 2400, 40, CURRENT_DATE, CURRENT_DATE + INTERVAL '40 days', 'active', ARRAY['AI', 'ML', 'NLP', 'Python'], 60),
('MobileFirst', 'Cross-Platform Mobile App UI Kit', 'Design a comprehensive UI kit for mobile apps with 50+ components in Figma', 'Figma, Mobile design patterns, Component library, Documentation', 'Intermediate', 600.00, 1200, 25, CURRENT_DATE, CURRENT_DATE + INTERVAL '25 days', 'active', ARRAY['Design', 'Mobile', 'UI/UX', 'Figma'], 100),
('DevTools Inc', 'VS Code Extension for Productivity', 'Build a VS Code extension that enhances developer productivity with custom features', 'TypeScript, VS Code API, Extension development, Documentation', 'Advanced', 1000.00, 2000, 45, CURRENT_DATE, CURRENT_DATE + INTERVAL '45 days', 'active', ARRAY['Tools', 'TypeScript', 'Extensions', 'DevTools'], 50);

-- Update global ranks
SELECT update_global_ranks();
