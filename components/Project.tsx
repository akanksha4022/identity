"use client"
import Image from "next/image";
import Toggle from "./ui/Toggle";
import { useState } from "react";

const Project = () => {
  const [project, setProject] = useState(true)
  return (
    <div className="min-h-screen">
      <div>
        <h1 className="uppercase">Projects I worked on</h1>
        <div>
          <Toggle enabled={project} onChange = {setProject} />
        </div>
      </div>
      
      <div>

      </div>
    </div>
  )
}

export default Project
