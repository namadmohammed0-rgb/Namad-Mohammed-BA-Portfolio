import "@/styles/resume.css";

const projects = [
	{
		no: "01",
		title: "SAP ↔ Unicommerce",
		text: "Connected SAP ERP workflows with a third-party commerce platform through integration, data mapping, and process coordination.",
		tags: ["SAP", "Integration", "Data mapping", "Third-party integration"],
	},
	{
		no: "02",
		title: "SAP + BEAS Manufacturing",
		text: "Supported manufacturing operations with BEAS production flows, inventory visibility, and reliable issue and receipt transactions.",
		tags: ["SAP B1", "BEAS", "Manufacturing", "ERP workflows"],
	},
	{
		no: "03",
		title: "WMS / FEFO / Picklist",
		text: "Improved warehouse-facing processes with clearer item movement, picking logic, and operational reporting.",
		tags: ["WMS", "FEFO", "Picklist", "Warehouse operations"],
	},
	{
		no: "04",
		title: "SAP Web / Mobile Portal",
		text: "Built SAP-integrated portals and mobile workflows that made Sales, Purchase, Inventory, and Expense operations easier to access.",
		tags: ["Portals", "Mobile", "Workflow", "Business process support"],
	},
	{
		no: "05",
		title: "SQL / HANA Reporting",
		text: "Created stored procedures, validation logic, and reports that helped teams reach reliable operational insight faster.",
		tags: ["SQL", "HANA", "Reporting", "Data analysis"],
	},
	{
		no: "06",
		title: "E-Invoicing / Automation",
		text: "Implemented process automation and e-invoicing solutions to reduce manual work and accelerate Accounts Receivable processing.",
		tags: ["Automation", "E-invoicing", "AR", "Process improvement"],
	},
	{
		no: "07",
		title: "SAP ↔ Telegram Automation with n8n",
		text: "Personal project exploring automated SAP-to-Telegram integration with n8n for notifications, workflow triggers, and faster operational communication.",
		tags: ["n8n", "SAP", "Telegram", "Personal project"],
	},
];

const whatIDo = [
	"Business Analysis",
	"ERP / SAP",
	"System Integration",
	"REST APIs",
	"SQL / SAP HANA",
	"Automation",
	"Workflow Design",
	"Data Mapping",
	"Third-party Integration",
	"Process Improvement",
];
const businessAnalysis = [
	"Requirements Gathering",
	"Process Mapping",
	"Gap Analysis",
	"Functional Documentation",
	"UAT",
	"Defect Management",
	"Stakeholder Management",
	"Root Cause Analysis",
];
const technical = [
	"SAP ERP",
	"SAP Business One",
	"ERP Integration",
	"System Integration",
	"REST APIs",
	"API Integration",
	"Data Mapping",
	"JSON",
	"Webhooks",
	"Third-party Integration",
	"SQL",
	"SAP HANA",
	"SQL Stored Procedures",
	"Data Analysis",
	"Reporting",
	"Data Validation",
	"Workflow Automation",
	"Process Automation",
	"n8n",
	"API-driven Automation",
];
const experience = [
	{
		year: "2024 — Present",
		title: "Business Analyst Team Lead",
		company: "UPBUFF (formerly FieldNXT Pvt. Ltd)",
		detail: "Leading ERP-integrated portals, workflow automation, BEAS manufacturing, SQL/HANA solutions, business analysis, and third-party integrations.",
		skills: ["Team leadership", "ERP integrations", "BEAS", "Automation"],
	},
	{
		year: "2023 — 2024",
		title: "SAP Business One Functional Consultant",
		company: "Indus Novature Softech Pvt. Ltd",
		detail: "Supported SAP B1 implementations, production reporting, process documentation, and user adoption.",
		skills: ["SAP B1", "Functional consulting", "UAT", "Documentation"],
	},
	{
		year: "2020 — 2022",
		title: "Financial Analyst",
		company: "CA Asha Zachariah & Co",
		detail: "Delivered reporting and analysis for 10+ clients, improved data validation, and supported audit and compliance work.",
		skills: ["Financial analysis", "Reporting", "Data validation", "Audit support"],
	},
	{
		year: "2015 — 2016",
		title: "Accountant / Audit Executive",
		company: "CA Alex Kuriakose & Co",
		detail: "Built a strong foundation in accounting operations, audit support, reconciliations, and financial controls.",
		skills: ["Accounting", "Reconciliation", "Financial controls", "Audit"],
	},
];

const stats = [
	{ code: "01", value: "10+", label: "Years across finance, ERP, and delivery" },
	{ code: "02", value: "30+", label: "Operational workflows mapped and improved" },
	{ code: "03", value: "15+", label: "ERP, automation, and reporting initiatives supported" },
	{ code: "04", value: "100%", label: "Focus on practical business outcomes" },
];

const cvHref = "./Namad-Mohammed-Portfolio.pdf";
const photoSrc = `${import.meta.env.BASE_URL}images/profile.jpg`;
const qrSrc = `${import.meta.env.BASE_URL}images/contact-qr.png`;

export default function Home() {
	return (
		<div className="resume-page">
			{/* ================= SHEET 1 (A4) ================= */}
			<section className="sheet">
				<aside className="resume-side">
					<img className="resume-photo" src={photoSrc} alt="Namad Mohammed" />
					<h1 className="resume-name">Namad Mohammed</h1>
					<p className="resume-role">ERP Integration &amp; Business Analyst</p>

					<div className="resume-contact">
						<span>Vembayam, Trivandrum, Kerala</span>
						<a href="tel:+916238414128">+91 62384 14128</a>
						<a href="mailto:namadmohammed0@gmail.com">namadmohammed0@gmail.com</a>
						<span className="links">
							<a href="#work">Projects</a>|
							<a href={cvHref} download="Namad-Mohammed-Portfolio.pdf" target="_blank" rel="noreferrer">
								Download CV
							</a>
						</span>
					</div>

					<hr className="resume-rule" />

					<h2 className="side-h">Skills</h2>

					<h3 className="side-sub">What I Do</h3>
					<ul className="side-list">
						{whatIDo.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>

					<h3 className="side-sub">Business Analysis</h3>
					<ul className="side-list">
						{businessAnalysis.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>

					<h3 className="side-sub">Technical Toolkit</h3>
					<p className="side-text">{technical.join(", ")}</p>
				</aside>

				<main className="resume-main" id="top">
					<h2 className="resume-headline">
						Business &amp; ERP Solutions —
						<br />
						ERP Integration &amp; Business Analyst
					</h2>
					<p className="resume-kicker">
						Status: Available · Role: ERP Integration &amp; Business Analyst
					</p>
					<div className="resume-headline-rule" />

					<h2 className="sec-h">Summary</h2>
					<p>
						Business Analyst with experience across ERP integration, business process
						improvement, automation, reporting, SQL/HANA, APIs, and third-party system
						integration. I work between business requirements and technical delivery,
						translating operational needs into practical systems and integration
						solutions.
					</p>
					<p>
						Connecting business requirements, ERP systems, APIs, data, and automation to
						build practical solutions that reduce manual work and improve business
						processes.
					</p>
					<p className="resume-flow">
						Business need → system solution · Requirements · Mapping · Delivery
					</p>
					<p className="entry-meta" style={{ marginTop: "0.6em" }}>
						Location: Trivandrum, Kerala / Remote · Expertise: ERP · Integration · APIs ·
						SQL/HANA · Automation · Experience: 10+ years across finance, ERP, and
						delivery · Building systems · connecting teams · reducing friction ·
						ERP • Business Analysis • Integration
					</p>

					<h2 className="sec-h">Impact</h2>
					<div className="impact">
						{stats.map((stat) => (
							<div key={stat.code}>
								<strong>{stat.value}</strong>
								<small>{stat.label}</small>
							</div>
						))}
					</div>

					<h2 className="sec-h">Professional Experience</h2>
					<p className="entry-meta" style={{ marginTop: "-0.3em" }}>
						Professional journey · present to past. Each role adds a new layer to the
						system: analysis, integration, leadership, and dependable delivery.
					</p>
					{experience.map((item) => (
						<div className="entry" key={item.title}>
							<h3 className="entry-h">
								{item.title} at {item.company} <span>— {item.year}</span>
							</h3>
							<ul>
								<li>{item.detail}</li>
								<li>
									<b>Skills:</b> {item.skills.join(" · ")}
								</li>
							</ul>
						</div>
					))}
					<h2 className="sec-h">Education</h2>
					<div className="entry">
						<h3 className="entry-h">
							Master&apos;s in Business Management at University of Siena, Italy{" "}
							<span>— 2016–2019</span>
						</h3>
						<ul>
							<li>
								Studied international management, corporate valuation, business law,
								strategic management, and financial accounting.
							</li>
						</ul>
					</div>
					<div className="entry">
						<h3 className="entry-h">
							Bachelor of Commerce (B.Com) at Mahatma Gandhi College, Kerala University{" "}
							<span>— 2012–2015</span>
						</h3>
						<ul>
							<li>
								Focused on auditing, management accounting, costing, economics, and
								business law.
							</li>
						</ul>
					</div>
				</main>
			</section>

			{/* ================= SHEET 2 (A4) ================= */}
			<section className="sheet">
				<aside className="resume-side">
					<h2 className="side-h">Languages</h2>
					<p className="side-text">English · Italian · Hindi · Malayalam</p>

					<hr className="resume-rule" />

					<h2 className="side-h">Contact</h2>
					<div className="resume-contact">
						<span>Vembayam, Trivandrum, Kerala</span>
						<a href="tel:+916238414128">+91 62384 14128</a>
						<a href="mailto:namadmohammed0@gmail.com">namadmohammed0@gmail.com</a>
					</div>

					<div className="resume-qr">
						<img src={qrSrc} alt="QR code with Namad Mohammed's contact details" />
						<small>Scan to save contact</small>
					</div>
				</aside>

				<main className="resume-main">
					<h2 className="sec-h" id="work">
						Selected Projects
					</h2>
					<p className="entry-meta" style={{ marginTop: "-0.3em" }}>
						Selected experience across ERP, manufacturing, portals, reporting,
						integration, automation, and a personal n8n project.
					</p>
					{projects.map((project) => {
						const personal = project.no === "07";
						return (
							<div className="entry" key={project.no}>
								<h3 className="entry-h">
									Project {project.no}: {project.title}{" "}
									<span>— {personal ? "Personal project" : "Selected experience"}</span>
								</h3>
								<ul>
									<li>{project.text}</li>
									<li>
										<b>Role:</b>{" "}
										{personal
											? "Business Analyst / Integration Consultant"
											: "Business Analyst / ERP Integration"}
										{" · "}
										<b>Module:</b> {project.tags.join(" · ")}
									</li>
								</ul>
							</div>
						);
					})}

					<div className="entry">
						<h3 className="entry-h">Languages &amp; Profile</h3>
						<ul>
							<li>
								<b>Languages:</b> English · Italian · Hindi · Malayalam
							</li>
							<li>
								Professional working communication across multicultural business and
								technology teams.
							</li>
						</ul>
					</div>

					<h2 className="sec-h" id="contact">
						Contact
					</h2>
					<p>
						<b>Let&apos;s build better workflows.</b> Reach out to discuss ERP,
						integration, business analysis, automation, or process improvement work.
					</p>
					<p>
						<a href="mailto:namadmohammed0@gmail.com">namadmohammed0@gmail.com</a> ·{" "}
						<a href="tel:+916238414128">+91 62384 14128</a> · Vembayam, Trivandrum,
						Kerala
					</p>
					<div className="cta-row">
						<a className="cta" href="mailto:namadmohammed0@gmail.com?subject=Portfolio%20Inquiry">
							Start a conversation
						</a>
						<a
							className="cta alt"
							href={cvHref}
							download="Namad-Mohammed-Portfolio.pdf"
							target="_blank"
							rel="noreferrer"
						>
							Download CV
						</a>
					</div>
				</main>
			</section>
		</div>
	);
}
