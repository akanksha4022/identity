"use client";
import Image from "next/image";
import Card from "./ui/Card";
import Toggle from "./ui/Toggle";
import { useState } from "react";

const Project = () => {
	const [project, setProject] = useState("Develop");

	return (
		<section className="min-h-screen flex justify-center px-6 py-20">
			<div className="w-full max-w-6xl flex flex-col lg:flex-row gap-16">
				{/* LEFT SIDE */}
				<div className="flex flex-col items-center justify-center lg:items-start gap-10 lg:w-75 ml-12">
					<h1 className="uppercase font-[Sansation] text-3xl md:text-4xl tracking-wide leading-tight text-center lg:text-left">
						Projects <br /> I worked on
					</h1>

					<Toggle enabled={project} onChange={setProject} />
				</div>

				{/* DIVIDER */}
				<div className="hidden lg:block w-px bg-[#3D292D]" />

				{/* RIGHT SIDE */}
				<div className="w-[73%] flex flex-col gap-8 mt-10">
					<Card
						image="/image.png"
						headline="Playlist Transfer"
						description="Built a web app that extracts YouTube playlist data and processes video titles using the YouTube Data API.
Implemented backend logic with Flask to handle API integration, pagination, and data parsing."
						tags={["Next js", "python", "Flask", "Youtube Api", "Spotify Api"]}
					/>
					<Card
						image="/dashboard.png"
						headline="My Image Dashboard"
						description="Built an image managemant reponsive dashboard using MERN Stack and used JWT token for authentication. Used gemini api to add tags and develop filter and search functionality"
						tags={[
							"React js",
							"node js",
							"MongoDB",
							"Express js",
							"Gemini API",
						]}
					/>
					<Card
						image="/wineQuality.png"
						headline="Wine Quality Prediction"
						description="Project description goes here."
						tags={["Machine Learning", "AWS", "CI/CD"]}
					/>
				</div>
			</div>
		</section>
	);
};

export default Project;
