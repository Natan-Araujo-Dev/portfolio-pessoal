import { useState } from "react";
import Text from "../components-base/text";
import OrbitImages from "../components-core/OrbitImages";
import ScrollSection from "../components-core/scroll-section";
import Tecnology from "../components-core/tecnology";
import useLanguage from "../hooks/useLanguage";
import useMobile from "../hooks/useMobile";
import { mainSkillsList } from "../objects/mainSkillsList";
import "./portfolio-showcase.css";

export default function Skills() {
	const { t } = useLanguage();
	const mobile = useMobile();
	const areas = mainSkillsList.map(({ title }) => ({ label: t(title) }));
	const [frontIndex, setFrontIndex] = useState(0);
	const skill = mainSkillsList[frontIndex] ?? mainSkillsList[0];
	const technologies = (
		<ul>
			{skill.skills.map(tech => <li key={tech}><Tecnology name={tech} /></li>)}
		</ul>
	);

	return (
		<ScrollSection id="habilidades" className="custom-section">
			<div className="skills-orbit-layout w-full max-w-6xl">
				<Text as="h2" variant="tomorrow-section" className="skills-orbit-heading max-sm:text-3xl sm:max-md:text-4xl">Habilidades</Text>
				<OrbitImages
					className="skills-orbit"
					images={areas}
					activeIndex={frontIndex}
					onFrontChange={setFrontIndex}
					onItemClick={setFrontIndex}
					holdOnClick
					holdOnDrag
					touchDragFromFront
					easing="easeIn"
					itemSize={104}
					radiusX={430}
					radiusY={mobile ? 390 : 160}
					showPath
					pathDash={8}
					duration={25}
					rotation={-9}
					hoverScale={mobile ? 1.05 : 1.5}
					depth={mobile ? 0.35 : 1}
					itemRadius={6}
					hoverSpeed={1}
					centerContent={
						<div className="skills-orbit-center">
							<Text as="h2" variant="tomorrow-section">HABILIDADES</Text>
							<div className="skills-orbit-details">
								<Text as="h3" variant="tomorrow-xs" className="skills-orbit-category">{skill.title}</Text>
								{technologies}
							</div>
						</div>
					}
				/>
				<div className="skills-orbit-details skills-orbit-details-compact">
					<p className="skills-orbit-technologies-title font-tomorrow text-xs font-semibold">
						{t("Tecnologias de {title}", { title: t(skill.title) })}
					</p>
					{technologies}
				</div>
			</div>
		</ScrollSection>
	);
}
