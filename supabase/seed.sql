-- Seed categories
INSERT INTO categories (name, slug, description, icon, sort_order) VALUES
('入门指南', 'getting-started', '编程基础、环境搭建、语言入门', 'rocket', 1),
('进阶提升', 'advanced', '框架深入、设计模式、工程化', 'trending-up', 2),
('实战项目', 'projects', '完整项目教程、代码实践', 'code', 3),
('面试指南', 'interview', '面试题、求职经验、简历指导', 'briefcase', 4);

-- Seed tags
INSERT INTO tags (name, slug) VALUES
('React', 'react'),
('Vue', 'vue'),
('TypeScript', 'typescript'),
('JavaScript', 'javascript'),
('Node.js', 'nodejs'),
('Python', 'python'),
('CSS', 'css'),
('Git', 'git'),
('Docker', 'docker'),
('算法', 'algorithm'),
('数据库', 'database'),
('AI', 'ai');
