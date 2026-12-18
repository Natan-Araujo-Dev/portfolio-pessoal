import type { SkillModel } from "../models/skillModel";

export const mainSkillsList: SkillModel[] = [
	{
		title: "Frontend",
		skills: [
			"React",
			"Next.js",
			"Axios",
			"Tailwind CSS",
			"Vite",
			"TypeScript",
			"JavaScript",
		],
	},

	{
		title: "Backend",
		skills: [
			"C#",
			".NET",
			"ASP.NET Core",
			"Entity Framework",
			"Dapper",
		],
	},

	{
		title: "Testes",
		skills: ["xUnit", "React Testing Library", "Playwright", "Postman"],
	},

	{
		title: "Banco de dados",
		skills: ["PostgreSQL", "SQL Server", "MySQL"],
	},

	{
		title: "Boas práticas",
		skills: ["CI/CD", "Clean Architecture", "DDD", "SOLID", "RESTful API"],
	},

	{
		title: "Cloud",
		skills: ["Vercel", "AWS EC2", "AWS RDS", "AWS S3", "AWS VPC"],
	},

	{
		title: "Container",
		skills: ["Docker", "Docker Compose", "Kubernetes"],
	},

	{
		title: "Mensageria",
		skills: ["RabbitMQ", "Kafka"],
	},

	{
		title: "Observabilidade",
		skills: ["Dynatrace"],
	},

	{
		title: "Ferramentas",
		skills: [
			"Git",
			"GitHub",
			"SonarQube",
			"Codex (ChatGPT)",
			"DBeaver",
			"Figma",
			"LucidChart",
		],
	},

	{
		title: "Metodologias ágeis",
		skills: ["Scrum", "Kanban"],
	},
];
