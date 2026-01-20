import React from 'react'

const ExperienceCard = () => {
     const JobDescription = [
    {
      title: "Shobhit Infotech Pvt Ltd",
      location: "Lucknow",
      year: "July 2024 - Present",
      desc: "Designed and developed scalable, modular dashboards in Next.js (React) with dynamic data and role-based views for SaaS users. Enhanced session-based UX using sessionStorage to reduce redundant API calls and improve perceived performance, and integrated Google Location API to significantly speed up address entry while minimizing errors. Built a maintainable frontend architecture with Context API, Redux, and custom hooks, implemented Razorpay payment flows, and strengthened code quality with TypeScript and unit tests using Jest and React Testing Library.",
      url: "https://www.shobhitinfotech.com/",
      role: "Sr. Software Engineer",
    },
    {
      title: "SAS ONE",
      location: "Lucknow",
      year: "Jan 2023 - June 2024",
      desc: "Integrated third-party and RESTful APIs to streamline frontend–backend communication and improve data handling efficiency. Implemented secure OAuth-based authentication supporting 100k+ users, and built AMP Web Stories and SSR, mobile-first pages with React (Next.js), achieving strong Core Web Vitals and Lighthouse scores. Collaborated on REST API design with pagination for optimized responses, and developed a custom CMS with WCAG-compliant, responsive components that enabled content teams to publish independently.",
      url: "https://www.sasone.in/",
      role: "Software Engineer",
    },
  ];
  return (
      
          <div className="grid md:grid-cols-1     ">
         
          <div className="order-2 md:order-2">
            <div className="flex flex-col gap-y-4 ">
              

              {JobDescription.map((item, idx) => (
                  
                       <div key={idx} className="border border-gray-200 shadow-md hover:shadow-2xl transition px-8 py-10  rounded-md">
        <a href={item.url} target="_blank">
          {" "}
          <div className="flex-initial text-[17px]  font-medium">
            {item.title}
          </div>
        </a>

        <div className="text-sm text-LightGray font-normal italic mt-1 ">
          {item.role}
        </div>
        <div className="text-LightGray text-xs opacity-50 font-normal italic">
          <a href={`${item.url}`} target="_blank" rel="noreferrer">
            {item.url}
          </a>
        </div>
        <div className="text-LightGray text-sm font-normal mt-4 text-justify">
          {item.desc}
        </div>
        <div className="flex justify-between text-LightGray bg-DeepNightBlack w-full h-auto text-xs rounded-full py-3 px-6 mt-4 font-normal opacity-50">
          <div>{item.year}</div> <div>{item.location}</div>
        </div>
      </div>
               
              ))}
            </div>
          </div>
        </div>
  )
}

export default ExperienceCard