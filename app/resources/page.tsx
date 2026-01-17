"use client"
import { useState } from "react"


export default function Resources() {
  const resources = ["Library","Pathway", "Internships", "Courses"]
  const [resourceState, setResourceState] = useState("Pathway")

  const clicked = (event) => {
    setResourceState(event.target.textContent);
    console.log(event.target.textContent);
   }

  return (
    <>
    <span className="tab flex justify-center items-center my-5 p-5 bg-green-200 w-min m-auto gap-5 rounded-xl">
      {resources.map((resource) => (
        <button key={resource} className="hover:text-white" onClick={() =>setResourceState(resource)}> {resource} </button>
      ))}
    </span>

      <p>Over 80% of pharmacists in the world are in community and reseach. However,as a Pharmacist, you are not limited to only community or hospital pharmacy. there are many options available for you to showcase you skills in broader industries including research, academia and  even technology. Here are some resources to help you out.</p>


      {resourceState === "Library" &&
      <div>this is the library</div> }

      {resourceState === "Pathway" &&
      <div>
        This section provides information on various career pathways available to pharmacy students and professionals. Explore different specializations, industries, and roles within the field of pharmacy to help you make informed decisions about your career trajectory.

      </div>
      }
      {resourceState === "Internships" &&
      <div>Here aresome internships, online and offline, for you as a pharmacy professional to part take in to gain hands on experience as a student. This page will be updated as more and more opportunites arise. Please visit from time to time to checkout these resources</div> }

      {resourceState === "Courses" &&
      <div>Extra courses to take as a pharmacy student to make your resume better</div> }
    </>
  )
}